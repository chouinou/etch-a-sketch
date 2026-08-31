// <----------- Variables ----------->
const DEFAULT_SIZE = 16 
const DEFAULT_MODE = "black"

let currentSize = DEFAULT_SIZE
let currentMode = DEFAULT_MODE

let mouseDown = false

const grid = document.getElementById("grid") ;

const sizeSmall = document.getElementById("size-16")
const sizeMedium = document.getElementById("size-32")
const sizeLarge = document.getElementById("size-64")

const colorBlack = document.getElementById("color-black")
const colorRandom = document.getElementById("color-random")
const colorRainbow = document.getElementById("color-rainbow")

const colorEraser = document.getElementById( "color-eraser")
const clear = document.getElementById("clear-button")

// <----------- Functions ----------->
function createGrid() {
    let squareSize = (grid.clientWidth / currentSize) ;

    for (let i = 0 ; i < currentSize * currentSize; i++ ) {
        const gridElement = document.createElement('div') ;
        gridElement.classList.add("grid-element") ;
        // squareSize - 2 for 1px margin compensation
        gridElement.style.width = (squareSize - 2) + "px" ;
        gridElement.style.height = (squareSize - 2 ) + "px" ;
        gridElement.addEventListener('mouseover', drawColor)
        gridElement.addEventListener('mousedown', drawColor) ;
        grid.appendChild(gridElement) ;
    }
}

function changeSize(newSize) {
    currentSize = newSize ;
    createGrid()
}

function changeColor(newColor) {
    currentMode = newColor ;
}

function randomColor() {
    const randomBetween = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const r = randomBetween(0, 255);
    const g = randomBetween(0, 255);
    const b = randomBetween(0, 255);
    return `rgb(${r},${g},${b})`;
    }

function drawColor(e) {
    if (mouseDown === true) {
        if ( currentMode == "rainbow") {
            e.target.style.backgroundColor = randomColor() ;
        }
        else {
            e.target.style.backgroundColor = currentMode ;
        }
    }}

function clearGrid() {
    grid.innerHTML = "" ;
}

function updateGrid() {
    clearGrid() ;
    createGrid() ;
}

// <----------- Event listeners ----------->
document.body.onmousedown = () => (mouseDown = true)
document.body.onmouseup = () => (mouseDown = false)

sizeSmall.addEventListener('click', () => {
    changeSize(16) ;
    updateGrid() ; })
sizeMedium.addEventListener('click', () => {
    changeSize(32) ;
    updateGrid() ; })
sizeLarge.addEventListener('click', () => {
    changeSize(64) ;
    updateGrid() ; })

colorBlack.addEventListener('click', () => changeColor("black"))
colorRandom.addEventListener('click', () => changeColor(randomColor()))
colorRainbow.addEventListener('click', () => changeColor("rainbow"))

colorEraser.addEventListener('click', () => changeColor("white"))
clear.addEventListener('click', () => updateGrid())

createGrid(DEFAULT_SIZE) ;