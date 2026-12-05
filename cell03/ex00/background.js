// Returns a random colour like "rgb(12, 200, 87)"
function randomColor() {
	var r = Math.floor(Math.random() * 256);
	var g = Math.floor(Math.random() * 256);
	var b = Math.floor(Math.random() * 256);
	return "rgb(" + r + ", " + g + ", " + b + ")";
}

document.getElementById("colorButton").addEventListener("click", function () {
	document.body.style.backgroundColor = randomColor();
});
