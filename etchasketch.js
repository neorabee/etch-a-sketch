let isDragging = false;
const gameSite = document.querySelector(".gamePlay");
const titleScreen = document.querySelector(".loadingScreenContainer");
const startBtn = document.querySelector(".startButton");
const newGrid = document.querySelector(".changeGrid");
const NumberOfSquares = document.querySelector(".inputValue");
const restartGrid = document.querySelector(".restart");
const divContainer = document.querySelector(".divContainer");


startBtn.addEventListener("click", () => {
    
    gameSite.style.display = 'block';
    document.body.style.background = "rgb(0,0,20)";
    titleScreen.style.opacity = "0";

    setTimeout(() => {
        titleScreen.style.display = "none";
    }, 1000);
    
});


newGrid.addEventListener('click', () => {
    
    NumberOfSquares.style.display = 'block';
    
});


NumberOfSquares.addEventListener('change', () => {
    
    let squareNumber = parseInt(NumberOfSquares.value, 10);
    if (!isNaN(squareNumber) && squareNumber > 0 && squareNumber < 101) {
        gridCreate(squareNumber);
    } else {
        alert("Enter valid number less than 100!");
    }
    
});

function gridCreate(squareNumber) {
    divContainer.innerHTML = "";

    for (let i = 0; i < squareNumber * squareNumber; i++) {
        const squareDiv = document.createElement("div");
        squareDiv.classList.add("squareDiv");
        squareDiv.style.flex = `0 0 calc(${(100 / squareNumber)}% - 2px)`;
        squareDiv.style.backgroundColor = "rgb(0,0,0)";
        divContainer.appendChild(squareDiv);
    }
    
}


document.addEventListener("mousedown", () => isDragging = true);
document.addEventListener("mouseup", () => isDragging = false);

document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const square = document.elementFromPoint(e.clientX, e.clientY)?.closest(".squareDiv");
    if (!square) return;

    let oldRGB = window.getComputedStyle(square).backgroundColor;
    let oldColor = oldRGB.match(/\d+/g).map(Number);
    oldColor = oldColor.map(s => Math.max(s - 10, 0));

    square.style.backgroundColor = `rgb(${oldColor[0]}, ${oldColor[1]}, ${oldColor[2]})`;
});

document.addEventListener("touchstart", () => isDragging = true);
document.addEventListener("touchend", () => isDragging = false);

document.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const touch = e.touches[0];
    const square = document.elementFromPoint(touch.clientX, touch.clientY)?.closest(".squareDiv");
    if (!square) return;

    let oldRGB = window.getComputedStyle(square).backgroundColor;
    let oldColor = oldRGB.match(/\d+/g).map(Number);
    oldColor = oldColor.map(s => Math.max(s - 10, 0));

    square.style.backgroundColor = `rgb(${oldColor[0]}, ${oldColor[1]}, ${oldColor[2]})`;
}, { passive: false });


restartGrid.addEventListener('click', () => {
    const squareDivs = document.querySelectorAll('.squareDiv');
    squareDivs.forEach(sq => {
        sq.style.backgroundColor = 'rgb(0,0,0)';
    });
});


gridCreate(16);
