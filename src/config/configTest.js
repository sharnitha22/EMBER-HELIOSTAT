import { GAME_CONFIG } from "./gameConfig.js";
import { GAME_SETTINGS } from "./gameSettings.js";

export function testGameConfiguration() {
    console.log("EMBER HELIOSTAT CONFIGURATION TEST");

    console.log("Game Title:", GAME_CONFIG.title);
    console.log("Canvas:", GAME_CONFIG.canvas.width, "x", GAME_CONFIG.canvas.height);
    console.log("Total Levels:", GAME_CONFIG.levels.total);
    console.log("Starting Lives:", GAME_CONFIG.gameplay.startingLives);
    console.log("Mirror Rotation:", GAME_SETTINGS.mirror.rotationStep);

    return true;
}