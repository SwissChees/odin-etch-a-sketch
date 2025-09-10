// 16 x 16 grid
let button = document.querySelector('button');
button.addEventListener('click', promptCanvas);

function promptCanvas() {
    numSquares = parseInt(prompt('Number of squares per side (X by X, 100 max, will truncate decimals): '));
    if (isNaN(numSquares) || numSquares > 100) alert("Please enter an integer less than 100");
    else {
        createCanvas(numSquares);
    }
}
let container = document.querySelector('.container');

function createCanvas(numSquares) {
    container.remove();
    container = document.createElement('div');
    container.setAttribute('class', 'container');
    let body = document.querySelector('body');
    body.appendChild(container);
    let sideLength = container.clientHeight / numSquares;
    for (let i = 0; i < numSquares * numSquares; i++) {
        let div = document.createElement('div');
        div.classList.add("box");
        div.style.cssText = `width: ${sideLength}px; height: ${sideLength}px;`;
        div.addEventListener("mouseenter", draw);
        container.appendChild(div);
    }
}
function draw(event) {
    event.target.classList.add("color");
}

createCanvas(16);