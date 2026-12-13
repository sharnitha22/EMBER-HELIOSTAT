import { GAME_STATES } from "./gameState.js";

import {
    gameState,
    changeGameState,
    resetGameState
} from "./stateManager.js";

export function testGameStates() {
    console.log("TESTING EMBER HELIOSTAT GAME STATES");

    resetGameState(1);

    console.assert(
        gameState.currentState === GAME_STATES.MENU,
        "Menu state test failed"
    );

    changeGameState(GAME_STATES.PLAYING);

    console.assert(
        gameState.isGameRunning === true,
        "Playing state test failed"
    );

    changeGameState(GAME_STATES.PAUSED);

    console.assert(
        gameState.isGameRunning === false,
        "Pause state test failed"
    );

    console.log("Game state tests completed.");
}