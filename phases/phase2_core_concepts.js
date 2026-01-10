function runPhase2CoreConcepts() {
	console.log("\nPHASE 2 ➤ Functions, Scope, Arrays, Objects");

	// 6️⃣ Functions --------------------------------------------
	function greet(name) {
		return `Hello, ${name}`;
	}

	const greetExpression = function (name) {
		return `Hi, ${name}`;
	};
	

	const greetArrow = (name = "Anonymous") => `Hey, ${name}`;
	console.log(greet("Ava"), greetExpression("Ben"), greetArrow());

	// 7️⃣ Scope & Hoisting -------------------------------------
	const outer = "global";
	{
		const blockScoped = "local";
		console.log(outer, blockScoped);
	}
	// Hoisting demo (var is hoisted, let/const have TDZ)
	console.log(hoistedVar); // undefined, because declaration moved up
	var hoistedVar = "Now assigned";
	// Accessing let/const before declaration would throw ReferenceError

	// 8️⃣ Arrays -----------------------------------------------
	const learners = ["Ava", "Ben", "Chloe"];
	learners.push("Dylan");
	learners.pop();
	learners.shift();
	learners.unshift("Zara");
	console.log(learners);

	const lengths = learners.map((name) => name.length);
	const longNames = learners.filter((name) => name.length > 3);
	const findBen = learners.find((name) => name === "Ben");
	const hasA = learners.some((name) => name.includes("a"));
	const allHaveE = learners.every((name) => name.includes("e"));
	const totalChars = learners.reduce((acc, name) => acc + name.length, 0);
	learners.forEach((name, index) => console.log(index, name));
	const [firstLearner, ...rest] = learners;
	const clone = [...learners];
	console.log({ lengths, longNames, findBen, hasA, allHaveE, totalChars, firstLearner, rest, clone });

	// 9️⃣ Objects -----------------------------------------------
	const student = {
		name: "Ava",
		progress: {
			js: "80%",
		},
		sayHi() {
			return `Hi, I'm ${this.name}`;
		},
	};
	student.level = "intermediate";
	console.log(student.sayHi());
	console.log(student["progress"].js);

	const {
		name: studentName,
		progress: { js: jsProgress },
		level,
	} = student;
	console.log({ studentName, jsProgress, level });
	console.log(Object.keys(student), Object.values(student), Object.entries(student));
}

module.exports = runPhase2CoreConcepts;
