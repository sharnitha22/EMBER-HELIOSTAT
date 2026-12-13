
import { gameState } from "../core/stateManager.js";
import {
    addScore,
    loseLife,
    resetScoreAndLives
} from "./scoreSystem.js";

export function testScoreSystem() {
    console.log("TESTING SCORE AND LIVES SYSTEM");

    resetScoreAndLives();

    addScore(50);
    console.assert(gameState.score === 50, "Score test failed");

    loseLife();
    console.assert(gameState.lives === 2, "Life reduction test failed");

    resetScoreAndLives();
    console.assert(gameState.score === 0, "Score reset failed");
    console.assert(gameState.lives === 3, "Lives reset failed");

    console.log("SCORE AND LIVES TESTS COMPLETED!");
    return true;
}
