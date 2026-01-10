/*
============================================================
 JavaScript Complete Syllabus (Zero → Advanced)
 Execute this orchestrator with `node hellow_world.js` to run
 every learning phase. Each phase lives in its own module under
 ./phases for focused exploration and easier maintenance.
============================================================
*/

const runPhase0Prerequisites = require("./phases/phase0_prerequisites");
const runPhase1Fundamentals = require("./phases/phase1_fundamentals");
const runPhase2CoreConcepts = require("./phases/phase2_core_concepts");
const {
	runPhase3Intermediate,
	runPhase3AdvancedFunctions,
} = require("./phases/phase3_intermediate");
const runPhase4DomBrowser = require("./phases/phase4_dom_browser");
const runPhase5Advanced = require("./phases/phase5_advanced");
const runPhase6RealWorld = require("./phases/phase6_real_world");
const runPhase7Backend = require("./phases/phase7_backend");
const runPhase8Quality = require("./phases/phase8_quality");
const runPhase9Projects = require("./phases/phase9_projects");

const phasePipeline = [
	runPhase0Prerequisites,
	runPhase1Fundamentals,
	runPhase2CoreConcepts,
	runPhase3Intermediate,
	runPhase3AdvancedFunctions,
	runPhase4DomBrowser,
	runPhase5Advanced,
	runPhase6RealWorld,
	runPhase7Backend,
	runPhase8Quality,
	runPhase9Projects,
];

console.log("🚀 Welcome to the JavaScript Mastery Journey!\n");

phasePipeline.forEach((phaseRunner) => {
	try {
		phaseRunner();
	} catch (error) {
		console.error(
			`❌ ${phaseRunner.name || "phase"} encountered an error:`,
			error.message
		);
	}
});

console.log("\n✅ End of guided tour. Keep iterating, building, and shipping!");
