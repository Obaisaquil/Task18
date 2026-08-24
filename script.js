const greetMsg = document.getElementById("greetmsg");
const colorBox = document.getElementsByClassName("box");

const greetBtn = document.getElementById("btn");

greetBtn.addEventListener("click", () => {
    const searchInput = document.getElementById("search-input");
    const greetMsg = document.getElementById("greetmsg");
    greetMsg.innerHTML = greetMsg.innerHTML+", "+searchInput.value;
});

colorBox[0].addEventListener("click", () => {
    colorBox[0].style.backgroundColor="red"
});
colorBox[1].addEventListener("click", () => {
    colorBox[1].style.backgroundColor="blue"
});
colorBox[2].addEventListener("click", () => {
    colorBox[2].style.backgroundColor="green"
});
colorBox[3].addEventListener("click", () => {
    colorBox[3].style.backgroundColor="yellow"
});