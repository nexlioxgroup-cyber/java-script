function runPhase1Fundamentals() {
	console.log("PHASE 1 ➤ Fundamentals");

	// 1️⃣ Basics -------------------------------------------------
	console.log("JavaScript is the programming language that powers the dynamic behavior on the web.");
	console.log("JS runs inside browsers and environments like Node.js");
	console.log("We observe output with console.log()");
	// Single-line comment
	/* Multi-line comments help document more complex ideas. */

	// 2️⃣ Variables & Data Types --------------------------------
	var legacy = "var is function-scoped"; // avoid unless necessary
	let flexible = 42; // block-scoped and reassignable
	const constant = "immutable binding"; // block-scoped, read-only reference

	const numberType = 3.14;
	const stringType = "text";
	const booleanType = true;
	const nullType = null; // deliberate empty value
	let undefinedType; // declared but not assigned
	const symbolType = Symbol("id");
	const bigIntType = 9007199254740991n;
	console.log(typeof numberType, typeof stringType, typeof booleanType);
	console.log(typeof nullType, typeof undefinedType); // null is historical bug: "object"
	console.log(typeof symbolType, typeof bigIntType);

	// 3️⃣ Operators --------------------------------------------
	const arithmetic = (5 + 3) * 2 - 4 / 2;
	console.log({ arithmetic });
	let assignment = 10;
	assignment += 5; // 15
	const equalLoose = 5 == "5"; // true (type coercion)
	const equalStrict = 5 === "5"; // false
	const logicalResult = true && !false;
	const ternary = logicalResult ? "yes" : "no";
	console.log({ equalLoose, equalStrict, logicalResult, ternary });

	// 4️⃣ Control Flow -----------------------------------------
	const score = 78;
	if (score >= 90) {
		console.log("Grade: A");
	} else if (score >= 75) {
		console.log("Grade: B");
	} else {
		console.log("Keep practicing");
	}

	const day = "mon";
	switch (day) {
		case "mon":
			console.log("Plan the week");
			break;
		case "fri":
			console.log("Review progress");
			break;
		default:
			console.log("Execute");
	}
	const truthyFalsy = Boolean(" "); // spaces are truthy
	console.log({ truthyFalsy });

	// 5️⃣ Loops ---------------------------------------------------

	for (let i = 0; i < 3; i++) {
		if (i === 1) continue;
		if (i === 2) {
			console.log("breaking early at", i);
			break;
		}
		console.log("for loop index", i);
	}

	let counter = 0;
	while (counter < 2) {
		console.log("while count", counter);
		counter++;
	}

	let doCounter = 0;
	do {
		console.log("do...while runs at least once", doCounter);
		doCounter++;
	} while (doCounter < 1);
}

module.exports = runPhase1Fundamentals;
