
import { GAME_CONFIG } from "../config/gameConfig.js";
import { LEVEL_CONFIG } from "../levels/levelConfig.js";

export function validateGameSetup() {
    console.log("================================");
    console.log("EMBER HELIOSTAT FINAL VALIDATION");
    console.log("================================");

    const canvas = document.getElementById("game-canvas");

    const levelOne = LEVEL_CONFIG?.[1];
    const levelTwo = LEVEL_CONFIG?.[2];

    const checks = {
        gameTitle: GAME_CONFIG?.title === "EMBER HELIOSTAT",
        canvasElement: Boolean(canvas),
        canvasWidth: Number(GAME_CONFIG?.canvas?.width) > 0,
        canvasHeight: Number(GAME_CONFIG?.canvas?.height) > 0,
        twoLevels: GAME_CONFIG?.levels?.total === 2,
        levelOneExists: Boolean(levelOne),
        levelTwoExists: Boolean(levelTwo),
        levelTwoHazards: levelTwo?.hazards === true
    };

    let passed = true;

    Object.entries(checks).forEach(([name, result]) => {
        console.log(
            `${name}: ${result ? "PASSED" : "FAILED"}`
        );

        if (!result) {
            passed = false;
        }
    });

    console.log("--------------------------------");
    console.log(
        "FINAL VALIDATION:",
        passed ? "SUCCESS" : "FAILED"
    );
    console.log("--------------------------------");

    return passed;
}
