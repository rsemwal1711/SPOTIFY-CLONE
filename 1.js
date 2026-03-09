let btn = document.querySelector("#btn");
let right = document.querySelector(".bg-grey");
let currMode = "dark";

btn.addEventListener("click", () => {
    if (currMode === "dark") {
        right.style.background = "linear-gradient(to left ,rgba(188, 174, 227, 0.75),rgb(221, 178, 178))";
        right.style.transition = "all 2s ease-in-out";
        btn.innerHTML = "DARK"
        currMode = "light";
    } else {
        right.style.background = "linear-gradient(to left , #311e60, #121212)";
        currMode = "dark";
        btn.innerHTML = "LIGHT"
        console.log("dark")
    }
});
