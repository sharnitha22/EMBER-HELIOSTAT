
import { gameState, changeGameState } from "../core/stateManager.js";
import { GAME_STATES } from "../core/gameState.js";

export function pauseGame() {
    if (gameState.currentState === GAME_STATES.PLAYING) {
        changeGameState(GAME_STATES.PAUSED);
        return true;
    }
    return false;
}

export function resumeGame() {
    if (gameState.currentState === GAME_STATES.PAUSED) {
        changeGameState(GAME_STATES.PLAYING);
        return true;
    }
    return false;
}

export function togglePause() {
    if (gameState.currentState === GAME_STATES.PLAYING) {
        return pauseGame();
    }
    if (gameState.currentState === GAME_STATES.PAUSED) {
        return resumeGame();
    }
    return false;
}
