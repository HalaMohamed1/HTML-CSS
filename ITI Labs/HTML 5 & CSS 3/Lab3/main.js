let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");

let xIn = document.getElementById("xIn");
let yIn = document.getElementById("yIn");
let wIn = document.getElementById("wIn");
let hIn = document.getElementById("hIn");
let colorIn = document.getElementById("colorIn");
let drawBtn = document.getElementById("drawBtn");
let clearBtn = document.getElementById("clearBtn");

let COLUMNS = 6;
let GAP = 20;

function drawChart() {
    let x = Number(xIn.value);
    let y = Number(yIn.value);
    let width = Number(wIn.value);
    let height = Number(hIn.value);
    let color = colorIn.value;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = color;

    for (let i = 0; i < COLUMNS; i++) {
        let columnX = x + i * (width + GAP);
        ctx.fillRect(columnX, y, width, height);
    }
}

drawBtn.addEventListener("click", drawChart);

clearBtn.addEventListener("click", function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});
