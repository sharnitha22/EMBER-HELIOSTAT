import { testGameStates } from "./core/stateTest.js";
import { testCanvasRendering } from "./graphics/renderTest.js";
import { testGameEntities } from "./entities/entityTest.js";
import { testPlayerMovement } from "./systems/movementTest.js";
import { initializeInput } from "./systems/inputHandler.js";
import { testMirrorRotation } from "./systems/mirrorRotationTest.js";
import { testMirrorControl } from "./systems/mirrorControlTest.js";

console.log("EMBER HELIOSTAT");
console.log("Welcome to the Blacksmith Bellows Rooms!");

console.log("Starting game state tests...");
testGameStates();

console.log("Starting canvas rendering test...");
testCanvasRendering();

console.log("Starting game entity tests...");
testGameEntities();

console.log("Initializing keyboard controls...");
initializeInput();

console.log("Starting player movement tests...");
testPlayerMovement();

console.log("Starting mirror rotation tests...");
testMirrorRotation();

console.log("Starting mirror control tests...");
testMirrorControl();

console.log("All current tests completed successfully!");