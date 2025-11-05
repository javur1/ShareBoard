const canvas = document.getElementById("drawingBoard");
const container = document.getElementById("boardContainer");
canvas.height = container.clientHeight;
canvas.width = container.clientWidth;

let imageData = null;

let context = canvas.getContext("2d", { willReadFrequently: true });
//let dpi =4;
//let cellSize =5;
//let pressed = false;
//canvas.height = total_height * dpi;
//canvas.width = total_width * dpi;
//canvas.style.height = total_height + "px";
//canvas.style.width = total_width + "px";
//let offset = {x: 0, y: 0};

context.fillStyle = "white";
context.fillRect(0, 0, canvas.width, canvas.height);

let draw_color = "black";
let draw_width = "7";
let is_drawing = false;

canvas.addEventListener("touchstart", start, false);
canvas.addEventListener("touchmove", draw, false);
canvas.addEventListener("mousedown", start, false);
canvas.addEventListener("mousemove", draw, false);
canvas.addEventListener("touchend", stop, false);
canvas.addEventListener("mouseup", stop, false);
window.addEventListener("resize", () => {
    container.clientHeight = window.innerHeight * 0.8;
    container.clientWidth = window.innerWidth * 0.8;
    canvas.height = container.clientHeight;
    canvas.width = container.clientWidth;

    context.putImageData(imageData, 0, 0);
});

let restore_array = [];
let index = -1;

// draw Grid

/* function drawGrid() {
   context.save();
   context.scale(dpi, dpi);
   context.translate(-0.5, -0.5);
  
   context.lineWidth = 1;
   context.strokeStyle = "silver";
   context.beginPath();
  
   for (let x = offset.x; x < canvas.width; x += cellSize) {
     context.moveTo(x, 0);
     context.lineTo(x, total_height);
   }
  
   for (let y = offset.y; y < canvas.height; y += cellSize) {
     context.moveTo(0, y);
     context.lineTo(total_width, y);
   }
  
   context.closePath();
   context.stroke();
  
   context.restore();
 } */

// Drawing strokes functions
function start(event) {
    is_drawing = true;
    context.beginPath();
    context.moveTo(
        event.clientX - canvas.getBoundingClientRect().left,
        event.clientY - canvas.getBoundingClientRect().top
    );
    //event.preventDefault();
}

function draw(event) {
    if (is_drawing) {
        context.lineTo(
            event.clientX - canvas.getBoundingClientRect().left,
            event.clientY - canvas.getBoundingClientRect().top
        );
        context.strokeStyle = draw_color;
        context.lineWidth = draw_width;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.stroke();

        imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        console.log(imageData);
    }
    //event.preventDefault();
}

function stop(event) {
    if (is_drawing) {
        context.stroke();
        context.closePath();
        is_drawing = false;
    }
    //event.preventDefault();
    //save last drawing
    if (event.type != "mouseout") {
        restore_array.push(
            context.getImageData(0, 0, canvas.width, canvas.height)
        );
        index += 1;
    }
}

let start_background_color = "white";
//clear canvas
function clear_canvas() {
    context.fillStyle = start_background_color;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillRect(0, 0, canvas.width, canvas.height);

    restore_array = [];
    index = -1;
}

//undo function
function undo_last() {
    if (index <= 0) {
        clear_canvas();
    } else {
        index -= 1;
        restore_array.pop();
        context.putImageData(restore_array[index], 0, 0);
    }
}

//Color funtions
function change_color(element) {
    draw_color = element;
}
