console.log("Let's begin js");
let currentSong = new Audio(); //global Variable
let currFolder;
let songs = [];



function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60);
    let secs = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

async function getSongs(folder){
    currFolder = folder;
    let a = await fetch(`http://127.0.0.1:5500/${folder}`);
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");

    // let songs = [];
    songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href.split(`/${folder}/`)[1])
        }        
    }
    let songsUL = document.querySelector(".songList ul");
songsUL.innerHTML = "";

for (const song of songs) {
    songsUL.innerHTML += `
    <li>
    <img src="music.svg" class="invert" alt="">
    <img src="/${folder}/cover.jpg" alt="" class="imgg">
    
    <div class="info">
    <div>${song.replaceAll("%20", " ")}</div>
    </div>
    
    <div class="playnow">
    <span>Play Now</span>
    <img src="play.svg" class="invert" alt="">
    </div>
    </li>
    `;
}

    
    
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e=>{
        e.addEventListener("click",element=>{
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })
    return songs;
}



const playMusic = (track, pause=false) =>{
    currentSong.src = `/${currFolder}/` + track

    // for initially setting song to 0th song
    if(!pause){
        currentSong.play();
        play.src = "pause.svg";
    }
    document.querySelector(".songInfo").innerHTML = decodeURI(track)
    document.querySelector(".songTime").innerHTML = "00 : 00"
    
}


async function displayAlbums(){
    let a = await fetch(`http://127.0.0.1:5500/SONGS/`);   
    let response = await a.text();
    console.log(response);
    let div = document.createElement("div");
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a");
    let array = Array.from(anchors)
        for (let index = 0; index < array.length; index++) {
            const e = array[index];
            
        if(e.href.includes("/SONGS/")){
            // This removes empty strings and gives the correct folder name.
            let folder = e.href.split("/").filter(part => part !== "").slice(-1)[0];


            // GETTING THE META-DETA OF EACH FOLDER:
            let a = await fetch(`http://127.0.0.1:5500/SONGS/${folder}/info.json`);   
            let response = await a.json();
            console.log(response);  

            let cardContainer = document.querySelector(".cardContainer");
            cardContainer.innerHTML += `<div data-folder="${folder}" class="card">
                        <div class="play">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5 20V4L19 12L5 20Z" stroke="#141B34" stroke-width="1.5" stroke-linejoin="round" />
                            </svg>
                        </div>
                        <img src="/SONGS/${folder}/cover.jpg" alt="">
                        <h2>${response.title}</h2>
                        <p>${response.description}</p>
                    </div>`
        }
    }

    // LOAD THE PLAYLIST WHEN CARD IS CLICKED:
    Array.from(document.getElementsByClassName("card")).forEach(e=>{

        e.addEventListener("click", async item=>{
            songs = await getSongs(`SONGS/${item.currentTarget.dataset.folder}`)
            
        })
    })
}

async function main(){

    // get the list of all the songs

    // let songs = await getSongs("SONGS/b");
    await getSongs("SONGS/b");
    console.log(songs);

    playMusic(songs[0],true);
    displayAlbums();
    // // Play the 1st song
    // var audio = new Audio(songs[0]);
    // // audio.play();
    
    // audio.addEventListener("loadeddata", () => {
        //     console.log(audio.duration,audio.currentSrc,audio.currentTime)
        // });
        
    let play = document.getElementById("play")
    play.addEventListener("click",()=>{
        if(currentSong.paused){
            currentSong.play()
            play.src = "pause.svg"
        }
        else{
            currentSong.pause()
            play.src = "play.svg"
        }
    })

    // Listen for timeUpdate:
    currentSong.addEventListener("timeupdate",()=>{
        document.querySelector(".songTime").innerHTML = `${formatTime(currentSong.currentTime)} : ${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime)/(currentSong.duration)*100 + "%"
    })
    
    // adding event listener to the seekBar :
    document.querySelector(".seekbar").addEventListener("click",e=>{
            let percent  = (e.offsetX/e.target.getBoundingClientRect().width) * 100;
            document.querySelector(".circle").style.left = percent+"%";
            currentSong.currentTime = ((currentSong.duration)*percent)/100;
    })

    // adding an event Listener for hamburger:
    document.querySelector(".hamburger").addEventListener("click" , ()=>{
        document.querySelector(".left").style.left = "0";
    })
    document.querySelector(".close").addEventListener("click" , ()=>{
        document.querySelector(".left").style.left = "-142%";
    })
    

    
    // adding eventListener to prev and next:
    let previous = document.querySelector("#previous");
    let next = document.querySelector("#next");


    // Get index of current song in playlist:
    // 1. currentSong.src → Full song URL
    // 2. .split("/") → Split URL by "/"
    // 3. .slice(-1)[0] → Get filename (e.g., "song2.mp3")
    // 4. songs.indexOf(...) → Find filename position in songs array
    // 5. let index → Store the index for navigation (previous/next song)

    previous.addEventListener("click",()=>{
        console.log("clicked");
        console.log(currentSong);
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0])
        if(index-1 >=0){
            playMusic(songs[index-1])
        }
    })


    next.addEventListener("click",()=>{
        console.log("clicked");
        console.log(currentSong);
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
        if(index+1 < songs.length){
            playMusic(songs[index+1]);
        }
    })
    
    // adding event to volume:

    // [0] → Selects the first <input> from that list.

    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",e=>{
        let image = document.querySelector(".volume img")
        console.log(e.target.value);
        // currentSong.volume = parseInt(e.target.value)/100;
        currentSong.volume = e.target.value / 100;
        if (e.target.value == 0) {
        image.src = "mute.svg";
    }
    else if (e.target.value <= 25) {
        image.src = "low.svg";
    }
    else if (e.target.value <= 80) {
        image.src = "medium.svg";
    }
    else {
        image.src = "highVol.svg";
    }
        
    })
    
    // adding event listener to mute the track:
    document.querySelector(".volume img").addEventListener("click", e => {
    console.log(e.target);
    let image = e.target;

    if (image.src.includes("highVol.svg") || image.src.includes("low.svg") || image.src.includes("medium.svg")) {
        image.src = "mute.svg";
        currentSong.volume = 0;
         document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
    } else {
        image.src = "highVol.svg";
        currentSong.volume = 0.2;
    }
});




    // LOAD THE PLAYLIST WHEN CARD IS CLICKED:
}
main()

