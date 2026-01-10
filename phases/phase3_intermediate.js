function runPhase3Intermediate() {
	console.log("\nPHASE 3 ➤ Intermediate Topics");

	// 🔟 Strings & Numbers ------------------------------------
	const phrase = "Learn JavaScript deeply";
	console.log(phrase.slice(0, 5));
	console.log(phrase.split(" "));
	console.log(phrase.replace("deeply", "today"));
	const name = "Ava";
	console.log(`Template literals embed values like ${name}`);
	console.log(Math.round(3.6), parseInt("42", 10), parseFloat("3.14"));

	// 1️⃣1️⃣ Date & Time ---------------------------------------
	const now = new Date();
	console.log(now.toISOString());
	console.log(now.toLocaleString());
	console.log(now.getTime()); // timestamp

	// 1️⃣2️⃣ Error Handling ------------------------------------
	try {
		JSON.parse("{invalid json}");
	} catch (error) {
		console.error("Caught error:", error.message);
		throw new Error("Custom descriptive error");
	} finally {
		console.log("Cleanup runs regardless");
	}
}

function runPhase3AdvancedFunctions() {
	try {
		console.log("\nPHASE 3 ➤ Advanced Functions & Async");

		function operate(a, b, callback) {
			return callback(a, b);
		}
		const sum = operate(2, 3, (x, y) => x + y);
		console.log({ sum });

		const multiplier = (factor) => (value) => factor * value; // closure
		console.log(multiplier(2)(5));

		(function immediate() {
			console.log("IIFE runs instantly");
		})();

		// 1️⃣4️⃣ Asynchronous JavaScript -----------------------------
		console.log("Synchronous log 1 (runs immediately)");
		setTimeout(() => console.log("Asynchronous via setTimeout"), 0);
		const intervalId = setInterval(() => {
			console.log("setInterval tick");
			clearInterval(intervalId);
		}, 5);
		console.log("Synchronous log 2 (still before async callbacks)");

		const mockPromise = new Promise((resolve) => {
			setTimeout(() => resolve("done"), 10);
		});
		mockPromise
			.then((value) => console.log("Promise resolved", value))
			.catch((err) => console.error(err));

		async function asyncFlow() {
			const result = await mockPromise;
			console.log("async/await got:", result);
		}
		asyncFlow();

		console.log("Event loop ensures async callbacks run after main stack");
	} catch (error) {
		console.error("Handled intentionally thrown error earlier:", error.message);
	}
}

module.exports = { runPhase3Intermediate, runPhase3AdvancedFunctions };
