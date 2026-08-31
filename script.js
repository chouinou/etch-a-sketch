// <----------- Variables ----------->
const DEFAULT_SIZE = 16 
const DEFAULT_MODE = "black"

let currentSize = DEFAULT_SIZE
let currentColor = DEFAULT_MODE


const sizeSmall = document.getElementById("size-16")
const sizeMedium = document.getElementById("size-32")
const sizeLarge = document.getElementById("size-64")
const colorBlack = document.getElementById("color-black")
const colorEraser = document.getElementById( "color-eraser")
const colorRandom = document.getElementById("random-color")
const clear = document.getElementById("clear-button")

const grid = document.getElementById("grid") ;

function createGrid() {
    // grid sizing
    let squareSize = (grid.clientWidth / currentSize) ;
    console.log(currentSize) 
    console.log(squareSize) ;
    // for building grid
    for (let i = 0 ; i < currentSize * currentSize; i++ ) {
        const gridElement = document.createElement('div')
        gridElement.classList.add("grid-element")
        // squareSize - 2 for margin compensation
        gridElement.style.width = (squareSize - 2) + "px" ;
        gridElement.style.height = (squareSize - 2 ) + "px" ;
        gridElement.addEventListener('mouseover', drawColor)
        grid.appendChild(gridElement)
    }
}

// <----------- Functions ----------->
function changeSize(newSize) {
    currentSize = newSize ;
    createGrid()
}

function changeColor(newColor) {
    currentColor = newColor ;
}

function randomColor() {
    const randomBetween = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const r = randomBetween(0, 255);
    const g = randomBetween(0, 255);
    const b = randomBetween(0, 255);
    return `rgb(${r},${g},${b})`;
    }

function drawColor(e) {
    //if !mousedown :
    e.target.style.backgroundColor = currentColor ;
}

function clearGrid() {
    grid.innerHTML = "" ;
}

function updateGrid() {
    clearGrid() ;
    createGrid() ;
}

// <----------- Event listeners ----------->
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
colorEraser.addEventListener('click', () => changeColor("white"))

clear.addEventListener('click', () => updateGrid())

createGrid(DEFAULT_SIZE)