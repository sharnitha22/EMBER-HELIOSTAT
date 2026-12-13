
import { gameState } from "../core/stateManager.js";
import { GAME_STATES } from "../core/gameState.js";
import { loadLevel, nextLevel, restartLevel } from "./levelManager.js";

export function testLevelManager() {
    console.log("TESTING LEVEL MANAGER");

    loadLevel(1);
    console.assert(gameState.currentLevel === 1, "Level 1 failed");

    nextLevel();
    console.assert(gameState.currentLevel === 2, "Level 2 failed");

    restartLevel();
    console.assert(gameState.currentLevel === 2, "Restart failed");

    nextLevel();
    console.assert(gameState.currentState === GAME_STATES.WON, "Win state failed");

    console.log("LEVEL MANAGER TESTS COMPLETED!");
    return true;
}

