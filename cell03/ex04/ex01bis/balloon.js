// jQuery version of cell 3-1
$(function () {
	var $balloon = $("#balloon");

	var MIN_SIZE = 200;
	var MAX_SIZE = 420;
	var colors = ["red", "green", "blue"];

	var size = MIN_SIZE;
	var colorIndex = 0;

	function draw() {
		$balloon.css({
			width: size + "px",
			height: size + "px",
			"background-color": colors[colorIndex]
		});
	}

	// Click: grow by 10px, next colour (red -> green -> blue -> red)
	$balloon.on("click", function () {
		size += 10;
		colorIndex = (colorIndex + 1) % colors.length;
		if (size > MAX_SIZE) {
			size = MIN_SIZE;
			colorIndex = 0;
		}
		draw();
	});

	// Mouse leaves: shrink by 5px (never below 200px), previous colour
	$balloon.on("mouseleave", function () {
		size = Math.max(MIN_SIZE, size - 5);
		colorIndex = (colorIndex - 1 + colors.length) % colors.length;
		draw();
	});

	draw();
});
