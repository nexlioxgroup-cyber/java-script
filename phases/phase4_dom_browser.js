function runPhase4DomBrowser() {
	console.log("\nPHASE 4 ➤ DOM & Browser APIs (run inside browsers)");
	console.log("The DOM (Document Object Model) is the structured tree representation of HTML that JS can read and modify.");
	if (typeof document === "undefined") {
		console.log("DOM APIs require a browser environment");
		return;
	}

	const title = document.getElementById("title");
	const mainButton = document.querySelector("button.primary");
	if (title) {
		title.textContent = "Updated via JS";
		title.style.color = "teal";
	}

	const note = document.createElement("p");
	note.textContent = "Created dynamically";
	document.body.appendChild(note);

	if (mainButton) {
		mainButton.addEventListener("click", (event) => {
			event.preventDefault();
			console.log("Button clicked", event.clientX);
		});
	}

	document.addEventListener(
		"keyup",
		(event) => console.log("Key pressed", event.key),
		true
	);

	localStorage.setItem("progress", "phase4");
	sessionStorage.setItem("session", Date.now());
	document.cookie = "visited=true; SameSite=Lax";
	console.log(navigator.geolocation ? "Geolocation ready" : "Not supported");
	navigator.clipboard?.writeText("Copied!");
}

module.exports = runPhase4DomBrowser;
