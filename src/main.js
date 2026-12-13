
import { testGameStates } from "./core/stateTest.js";
import { testCanvasRendering } from "./graphics/renderTest.js";
import { testGameEntities } from "./entities/entityTest.js";
import { testPlayerMovement } from "./systems/movementTest.js";
import { initializeInput } from "./systems/inputHandler.js";
import { testMirrorRotation } from "./systems/mirrorRotationTest.js";
import { testMirrorControl } from "./systems/mirrorControlTest.js";
import { testLightBeam } from "./entities/lightBeamTest.js";
import { testLightCollectorSystem } from "./systems/lightCollectorTest.js";
import { testLightDetection } from "./systems/lightDetectionTest.js";

console.log("================================");
console.log("       EMBER HELIOSTAT");
console.log("================================");

testGameStates();
testCanvasRendering();
testGameEntities();

initializeInput();

testPlayerMovement();
testMirrorRotation();
testMirrorControl();
testLightBeam();
testLightCollectorSystem();
testLightDetection();

console.log("================================");
console.log("ALL TESTS COMPLETED SUCCESSFULLY!");
console.log("================================");
