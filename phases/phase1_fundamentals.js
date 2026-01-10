function runPhase0Foundations() {
    console.log("PHASE 0 ➤ JavaScript Foundations (Getting Ready)");

    // 0.1 What is JavaScript? ---------------------------------
    console.log("JavaScript makes web pages interactive.");
    console.log("Examples: button clicks, form validation, popups, dynamic content, games, backend (Node.js)");
    console.log("HTML = structure · CSS = design · JavaScript = behavior");

    // 0.2 Where JavaScript Runs --------------------------------
    console.log("Runs in browsers (Chrome/Firefox/Edge) → frontend");
    console.log("Runs on servers via Node.js → backend");
    console.log("For now, focus on browser JavaScript.");

    // 0.3 Tools You Need ---------------------------------------
    console.log("Tools: 1) Browser (Chrome) → F12 → Console  2) Code Editor (VS Code)");
    console.log("Create files like index.html and script.js to organize code.");

    // 0.4 Your First JavaScript Code ---------------------------
    console.log("First code demo: console.log(\"Hello JavaScript\");");
    console.log("Hello JavaScript");
    console.log("console.log() prints output; strings are text values.");

    // 0.5 How JavaScript Executes ------------------------------
    console.log("JS reads top-to-bottom, executes line-by-line.");
    console.log("Line 1");
    console.log("Line 2");
    console.log("Line 3");

    // 0.6 Comments (ignored by the engine) ---------------------
    // Single-line comment example:
    // This is a comment
    /*
    Multi-line comment example:
    This is
    a multi-line
    comment
    */
    console.log("Comments explain code; they don't execute.");

    // Practice (do in browser console) -------------------------
    console.log("Practice: Type these in the Console →");
    console.log("console.log(\"My name is Sayan\");");
    console.log("console.log(10 + 20);");

    // Optional: show expected output here
    console.log("My name is Sayan");
    console.log(10 + 20);
}

function runPhase1Fundamentals() {
	console.log("PHASE 1 ➤ JavaScript Basics (Core Foundation)");

	// 1.1 Variables ---------------------------------------------
	console.log("Variables store data just like labeled containers.");
	let age = 21;
	console.log("Example variable → let age =", age);

	// 1.2 Variable Keywords -------------------------------------
	let name = "Sayan";
	const country = "India";
	var legacy = "var is older and function-scoped"; // mention but avoid using
	console.log({ name, country, legacy });

	// 1.3 Data Types ---------------------------------------------
	let score = 100;
	let price = 99.99;
	let city = "Kolkata";
	let isStudent = true;
	let isWorking = false;
	let unknown;
	let emptyValue = null;
	console.log({ score, price, city, isStudent, isWorking, unknown, emptyValue });

	// 1.4 Checking Data Type ------------------------------------
	console.log("typeof age →", typeof age);

	// 1.5 Operators ---------------------------------------------
	console.log("Arithmetic: 10+5=", 10 + 5, "10-5=", 10 - 5, "10*5=", 10 * 5, "10/5=", 10 / 5, "10%3=", 10 % 3);
	let x = 10;
	x += 5;
	console.log("Assignment: x becomes", x);
	console.log("Comparison: 5 == '5' →", 5 == "5", "| 5 === '5' →", 5 === "5");
	console.log("Logical: true && false →", true && false, "| true || false →", true || false, "| !true →", !true);

	// 1.6 Conditions --------------------------------------------
	if (age >= 18) {
		console.log("You can vote");
	} else {
		console.log("You cannot vote");
	}
	let marks = 85;
	if (marks > 90) {
		console.log("A+");
	} else if (marks > 75) {
		console.log("A");
	} else {
		console.log("Pass");
	}

	// 1.7 Loops --------------------------------------------------
	for (let i = 1; i <= 5; i++) {
		console.log("for loop count", i);
	}
	let i = 1;
	while (i <= 3) {
		console.log("while loop count", i);
		i++;
	}

	// Bonus: more data types to preview -------------------------
	const symbolType = Symbol("id");
	const bigIntType = 9007199254740991n;
	console.log("Extra types →", typeof symbolType, typeof bigIntType);
}

module.exports = runPhase1Fundamentals;
module.exports.runPhase0Foundations = runPhase0Foundations;
