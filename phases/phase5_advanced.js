function runPhase5Advanced() {
	console.log("\nPHASE 5 ➤ Deep Concepts");

	// 1️⃣8️⃣ Execution context, call stack, heap, GC explained in comments.
	// Imagine each function call adds to the call stack; when finished,
	// it pops off, freeing memory in the heap as garbage collector runs.

	// 1️⃣9️⃣ this, call, apply, bind -----------------------------
	const person = {
		name: "Chloe",
		greet(prefix) {
			return `${prefix} ${this.name}`;
		},
	};
	console.log(person.greet("Hello"));

	const other = { name: "Dylan" };
	console.log(person.greet.call(other, "Hi"));
	console.log(person.greet.apply(other, ["Hey"]));
	const bound = person.greet.bind(other, "Hola");
	console.log(bound());

	// 2️⃣0️⃣ Prototypes & Inheritance ---------------------------
	function Course(title) {
		this.title = title;
	}
	Course.prototype.describe = function () {
		return `Course: ${this.title}`;
	};
	const jsCourse = new Course("JavaScript");
	console.log(jsCourse.describe());

	class AdvancedCourse extends Course {
		constructor(title, level) {
			super(title);
			this.level = level;
		}
		describe() {
			return `${super.describe()} (${this.level})`;
		}
	}
	const adv = new AdvancedCourse("JS", "Advanced");
	console.log(adv.describe());

	// 2️⃣1️⃣ Modules ---------------------------------------------
	// In real projects use ES modules: export const value = ...; import { value } from './file.js';
	// Named exports allow multiple exports per file; default exports (export default value)
	// let you export a single primary value. Node/CommonJS uses module.exports/require.

	// 2️⃣2️⃣ Advanced ES6+ Features -----------------------------
	const maybeUser = { profile: { name: "Eva" } };
	console.log(maybeUser.profile?.name); // optional chaining
	const provided = null ?? "fallback"; // nullish coalescing
	const collect = (...items) => items;
	console.log(collect(1, 2, 3));
	// Dynamic import example (commented):
	// const module = await import('./module.js');
}

module.exports = runPhase5Advanced;
