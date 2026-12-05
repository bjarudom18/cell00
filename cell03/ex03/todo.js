var list = document.getElementById("ft_list");
var COOKIE_NAME = "ft_list";

// ---------- Cookie helpers ----------

// Save every TO DO (top to bottom) into one cookie
function saveTodos() {
	var todos = [];
	var items = list.children;
	for (var i = 0; i < items.length; i++) {
		todos.push(items[i].textContent);
	}
	var value = encodeURIComponent(JSON.stringify(todos));
	// Keep the cookie for one year so it survives closing the browser
	document.cookie = COOKIE_NAME + "=" + value + "; max-age=31536000; path=/";
}

// Read the saved TO DOs back from the cookie (empty list if no cookie)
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

// ---------- DOM helpers ----------

function createTodoElement(text) {
	var item = document.createElement("div");
	item.textContent = text;
	item.addEventListener("click", function () {
		if (confirm("Do you want to remove this TO DO?")) {
			list.removeChild(item); // really removed from the DOM, not hidden
			saveTodos();
		}
	});
	return item;
}

// ---------- Buttons ----------

document.getElementById("new").addEventListener("click", function () {
	var text = prompt("New TO DO:");
	if (text === null || text.trim() === "") {
		return;
	}
	// New TO DOs go at the top of the list
	list.insertBefore(createTodoElement(text.trim()), list.firstChild);
	saveTodos();
});

// ---------- Start ----------

var saved = loadTodos();
for (var i = 0; i < saved.length; i++) {
	list.appendChild(createTodoElement(saved[i]));
}
