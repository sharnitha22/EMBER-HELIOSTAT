
import { testGameStates } from "./core/stateTest.js";
import { testCanvasRendering } from "./graphics/renderTest.js";
import { testGameEntities } from "./entities/entityTest.js";
import { testPlayerMovement } from "./systems/movementTest.js";
import { initializeInput } from "./systems/inputHandler.js";
import { testMirrorRotation } from "./systems/mirrorRotationTest.js";
import { testMirrorControl } from "./systems/mirrorControlTest.js";
import { testLightBeam } from "./entities/lightBeamTest.js";
import { testLightCollectorSystem } from "./systems/lightCollectorTest.js";

console.log("================================");
console.log("       EMBER HELIOSTAT");
console.log("================================");

console.log("Testing game states...");
testGameStates();

console.log("Testing canvas rendering...");
testCanvasRendering();

console.log("Testing game entities...");
testGameEntities();

console.log("Initializing keyboard controls...");
initializeInput();

console.log("Testing player movement...");
testPlayerMovement();

console.log("Testing mirror rotation...");
testMirrorRotation();

console.log("Testing mirror controls...");
testMirrorControl();

console.log("Testing light beam...");
testLightBeam();

console.log("Testing light collector system...");
testLightCollectorSystem();

console.log("================================");
console.log("ALL TESTS COMPLETED SUCCESSFULLY!");
console.log("================================");
