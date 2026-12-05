var balloon = document.getElementById("balloon");

var MIN_SIZE = 200;
var MAX_SIZE = 420;
var colors = ["red", "green", "blue"];

var size = MIN_SIZE;
var colorIndex = 0;

function draw() {
	balloon.style.width = size + "px";
	balloon.style.height = size + "px";
	balloon.style.backgroundColor = colors[colorIndex];
}

// Click: grow by 10px, next colour (red -> green -> blue -> red)
balloon.addEventListener("click", function () {
	size += 10;
	colorIndex = (colorIndex + 1) % colors.length;
	if (size > MAX_SIZE) {
		// Boom! Back to the original balloon
		size = MIN_SIZE;
		colorIndex = 0;
	}
	draw();
});

// Mouse leaves: shrink by 5px (never below 200px), previous colour
balloon.addEventListener("mouseleave", function () {
	size = Math.max(MIN_SIZE, size - 5);
	colorIndex = (colorIndex - 1 + colors.length) % colors.length;
	draw();
});

draw();
