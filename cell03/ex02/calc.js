// A value is valid only if it is a positive integer (>= 0): digits only
function isPositiveInteger(value) {
	return /^\d+$/.test(value);
}

document.getElementById("calc").addEventListener("submit", function (event) {
	event.preventDefault(); // stop the page from reloading

	var leftText = document.getElementById("left").value;
	var rightText = document.getElementById("right").value;
	var operator = document.getElementById("operator").value;

	if (!isPositiveInteger(leftText) || !isPositiveInteger(rightText)) {
		alert("Error :(");
		return;
	}

	var left = parseInt(leftText, 10);
	var right = parseInt(rightText, 10);

	if ((operator === "/" || operator === "%") && right === 0) {
		alert("It's over 9000!");
		return;
	}

	var result;
	if (operator === "+") result = left + right;
	else if (operator === "-") result = left - right;
	else if (operator === "*") result = left * right;
	else if (operator === "/") result = left / right;
	else result = left % right;

	alert(result);
	console.log(result);
});

// Every 30 seconds, remind the user that the calculator exists
setInterval(function () {
	alert("Please, use me...");
}, 30000);
