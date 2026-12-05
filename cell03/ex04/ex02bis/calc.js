// jQuery version of cell 3-2
function isPositiveInteger(value) {
	return /^\d+$/.test(value);
}

$(function () {
	$("#calc").on("submit", function (event) {
		event.preventDefault();

		var leftText = $("#left").val();
		var rightText = $("#right").val();
		var operator = $("#operator").val();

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

	setInterval(function () {
		alert("Please, use me...");
	}, 30000);
});
