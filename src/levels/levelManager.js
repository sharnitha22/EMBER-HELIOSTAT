
import { gameState } from "../core/stateManager.js";
import { GAME_STATES } from "../core/gameState.js";
import { changeGameState } from "../core/stateManager.js";

export function loadLevel(level) {
    if (level < 1 || level > 2) {
        console.error("Invalid level!");
        return false;
    }

    gameState.currentLevel = level;
    gameState.score = 0;
    gameState.lives = 3;
    gameState.timeRemaining = 120;

    changeGameState(GAME_STATES.PLAYING);

    console.log("Level", level, "loaded!");
    return true;
}

export function nextLevel() {
    if (gameState.currentLevel < 2) {
        return loadLevel(gameState.currentLevel + 1);
    }

    changeGameState(GAME_STATES.WON);
    return true;
}

export function restartLevel() {
    return loadLevel(gameState.currentLevel);
}
