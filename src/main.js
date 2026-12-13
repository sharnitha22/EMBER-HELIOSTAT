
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
import { testScoreSystem } from "./systems/scoreSystemTest.js";
import { testTimerSystem } from "./systems/timerTest.js";
import { testLevelManager } from "./levels/levelTest.js";
import { testCollisionSystem } from "./systems/collisionTest.js";
import { testLevelConfig } from "./levels/levelConfigTest.js";
import { testHazard } from "./entities/hazardTest.js";
import { testPauseSystem } from "./systems/pauseTest.js";
import { testGameHUD } from "./ui/hudTest.js";

console.log("===== EMBER HELIOSTAT =====");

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
testScoreSystem();
testTimerSystem();
testLevelManager();
testCollisionSystem();
testLevelConfig();
testHazard();
testPauseSystem();
testGameHUD();

console.log("===== ALL TESTS COMPLETED =====");
