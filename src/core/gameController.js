import {
    GAME_STATES
} from "./gameState.js";

import {
    gameState,
    changeGameState,
    resetGameState
} from "./stateManager.js";

export function startGame(level = 1) {
    resetGameState(level);
    changeGameState(GAME_STATES.PLAYING);
    console.log("Game started at level:", level);
}

export function pauseGame() {
    if (gameState.currentState === GAME_STATES.PLAYING) {
        changeGameState(GAME_STATES.PAUSED);
    }
}

export function resumeGame() {
    if (gameState.currentState === GAME_STATES.PAUSED) {
        changeGameState(GAME_STATES.PLAYING);
    }
}

export function endGame() {
    changeGameState(GAME_STATES.LOST);
}

export function completeLevel() {
    if (gameState.currentLevel < 2) {
        gameState.currentLevel++;
        changeGameState(GAME_STATES.LEVEL_COMPLETE);
    } else {
        changeGameState(GAME_STATES.WON);
    }
}