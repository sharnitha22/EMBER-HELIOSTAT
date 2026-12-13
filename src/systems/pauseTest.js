
import { gameState, resetGameState } from "../core/stateManager.js";
import { GAME_STATES } from "../core/gameState.js";
import { pauseGame, resumeGame, togglePause } from "./pauseSystem.js";

export function testPauseSystem() {
    console.log("TESTING PAUSE SYSTEM");

    resetGameState(1);

    pauseGame();
    console.assert(gameState.currentState === GAME_STATES.PAUSED, "Pause failed");

    resumeGame();
    console.assert(gameState.currentState === GAME_STATES.PLAYING, "Resume failed");

    togglePause();
    console.assert(gameState.currentState === GAME_STATES.PAUSED, "Toggle pause failed");

    togglePause();
    console.assert(gameState.currentState === GAME_STATES.PLAYING, "Toggle resume failed");

    console.log("PAUSE SYSTEM TESTS COMPLETED!");
    return true;
}
