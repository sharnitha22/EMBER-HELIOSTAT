
import { GAME_CONFIG } from "../config/gameConfig.js";
import { LEVEL_CONFIG } from "../levels/levelConfig.js";

export function validateGameSetup() {
    console.log("================================");
    console.log("EMBER HELIOSTAT FINAL VALIDATION");
    console.log("================================");

    const checks = {
        gameTitle: GAME_CONFIG.title === "EMBER HELIOSTAT",
        canvasWidth: GAME_CONFIG.canvas.width > 0,
        canvasHeight: GAME_CONFIG.canvas.height > 0,
        twoLevels: GAME_CONFIG.levels.total === 2,
        levelOne: LEVEL_CONFIG[1] !== undefined,
        levelTwo: LEVEL_CONFIG[2] !== undefined,
        levelTwoHazards: LEVEL_CONFIG[2].hazards === true
    };

    let passed = true;

    Object.entries(checks).forEach(([name, result]) => {
        console.log(
            name + ": " + (result ? "PASSED" : "FAILED")
        );

        if (!result) passed = false;
    });

    console.log("FINAL VALIDATION:", passed ? "SUCCESS" : "FAILED");

    return passed;
}
