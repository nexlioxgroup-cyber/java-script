function runPhase6RealWorld() {
	console.log("\nPHASE 6 ➤ Real-World Usage");

	// 2️⃣3️⃣ Working with APIs ---------------------------------
	console.log("REST APIs expose resources at URLs; you talk via HTTP methods like GET, POST, PUT, DELETE in JSON format.");
	console.log("HTTP methods overview:", ["GET", "POST", "PUT", "DELETE"]);
	async function fetchCourses() {
		try {
			const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
			if (!response.ok) throw new Error("Request failed");
			const data = await response.json();
			console.log("Fetched sample data", data);
		} catch (error) {
			console.error("API error", error.message);
		}
	}
	if (typeof fetch !== "undefined") {
		fetchCourses();
	} else {
		console.log("Fetch API available in modern browsers / Node 18+");
	}

	// 2️⃣4️⃣ Performance ----------------------------------------
	function debounce(fn, delay = 300) {
		let timer;
		return (...args) => {
			clearTimeout(timer);
			timer = setTimeout(() => fn(...args), delay);
		};
	}

	function throttle(fn, interval = 300) {
		let lastTime = 0;
		return (...args) => {
			const now = Date.now();
			if (now - lastTime >= interval) {
				lastTime = now;
				fn(...args);
			}
		};
	}

	const memoize = (fn) => {
		const cache = new Map();
		return (arg) => {
			if (cache.has(arg)) return cache.get(arg);
			const result = fn(arg);
			cache.set(arg, result);
			return result;
		};
	};

	// 2️⃣5️⃣ Security Basics ------------------------------------
	console.log("Security focus ➤ XSS: sanitize/escape all dynamic output.");
	console.log("Security focus ➤ CSRF: use same-site cookies or CSRF tokens for state-changing requests.");
	console.log("Security focus ➤ CORS: configure allowed origins/headers on the server.");
	console.log("Security focus ➤ Secure coding: validate inputs, avoid eval, rotate secrets, and use HTTPS.");
}

module.exports = runPhase6RealWorld;
