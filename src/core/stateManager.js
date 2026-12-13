import { GAME_STATES, initialGameState } from "./gameState.js";

export const gameState = { ...initialGameState };

export function changeGameState(newState) {
    const validStates = Object.values(GAME_STATES);

    if (!validStates.includes(newState)) {
        console.error("Invalid game state:", newState);
        return false;
    }

    gameState.currentState = newState;
    gameState.isGameRunning = newState === GAME_STATES.PLAYING;

    console.log("Game state changed to:", newState);
    return true;
}

export function resetGameState(level = 1) {
    Object.assign(gameState, initialGameState, {
        currentLevel: level
    });

    console.log("Game state reset. Level:", level);
}