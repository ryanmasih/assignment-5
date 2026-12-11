function bigger() {
	document.getElementById("text").style.fontSize = "24pt";
}

function fancify() {
	var text = document.getElementById("text");
	if (document.getElementById("fancy").checked) {
		text.style.fontWeight = "bold";
		text.style.color = "blue";
		text.style.textDecoration = "underline";
	} else {
		text.style.fontWeight = "normal";
		text.style.color = "black";
		text.style.textDecoration = "none";
	}
}

function moo() {
	var text = document.getElementById("text");
	var parts = text.value.toUpperCase().split(".");
	for (var i = 0; i < parts.length - 1; i++) {
		if (parts[i].trim() !== "") {
			parts[i] = parts[i] + "-Moo";
		}
	}
	text.value = parts.join(".");
}
