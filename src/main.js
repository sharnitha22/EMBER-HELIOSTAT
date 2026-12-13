
import { initializeInput } from "./systems/inputHandler.js";
import { startGameLoop } from "./core/gameLoop.js";
import { validateGameSetup } from "./core/finalValidation.js";

console.log("================================");
console.log("       EMBER HELIOSTAT");
console.log("================================");

const isValid = validateGameSetup();

if (isValid) {
    initializeInput();
    startGameLoop(1);
    console.log("GAME INITIALIZED SUCCESSFULLY!");
} else {
    console.error("Game validation failed. Check the configuration.");
}
