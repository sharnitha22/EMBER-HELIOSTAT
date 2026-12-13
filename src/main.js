
import { initializeInput } from "./systems/inputHandler.js";
import { startGameLoop } from "./core/gameLoop.js";

console.log("================================");
console.log("       EMBER HELIOSTAT");
console.log("================================");

initializeInput();
startGameLoop(1);

console.log("GAME INITIALIZED SUCCESSFULLY!");
