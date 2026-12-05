// jQuery version of cell 3-3
$(function () {
	var $list = $("#ft_list");
	var COOKIE_NAME = "ft_list";

	function saveTodos() {
		var todos = $list.children().map(function () {
			return $(this).text();
		}).get();
		var value = encodeURIComponent(JSON.stringify(todos));
		document.cookie = COOKIE_NAME + "=" + value + "; max-age=31536000; path=/";
	}

	function loadTodos() {
		var cookies = document.cookie.split("; ");
		for (var i = 0; i < cookies.length; i++) {
			var parts = cookies[i].split("=");
			if (parts[0] === COOKIE_NAME && parts[1]) {
				try {
					return JSON.parse(decodeURIComponent(parts[1]));
				} catch (e) {
					return [];
				}
			}
		}
		return [];
	}

	function createTodoElement(text) {
		return $("<div>").text(text).on("click", function () {
			if (confirm("Do you want to remove this TO DO?")) {
				$(this).remove(); // removed from the DOM, not hidden
				saveTodos();
			}
		});
	}

	$("#new").on("click", function () {
		var text = prompt("New TO DO:");
		if (text === null || $.trim(text) === "") {
			return;
		}
		$list.prepend(createTodoElement($.trim(text)));
		saveTodos();
	});

	$.each(loadTodos(), function (i, text) {
		$list.append(createTodoElement(text));
	});
});
