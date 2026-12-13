import { testGameStates } from "./core/stateTest.js";
import { testCanvasRendering } from "./graphics/renderTest.js";

console.log("EMBER HELIOSTAT");
console.log("Game project initialized successfully.");
console.log("Welcome to the Blacksmith Bellows Rooms!");

console.log("Starting game state tests...");
testGameStates();

console.log("Starting canvas rendering test...");
testCanvasRendering();

console.log("All Phase 4 tests completed.");