
import { gameState } from "../core/stateManager.js";

export function addScore(points = 10) {
    gameState.score += points;
    console.log("Score:", gameState.score);
    return gameState.score;
}

export function loseLife() {
    gameState.lives = Math.max(0, gameState.lives - 1);
    console.log("Lives:", gameState.lives);
    return gameState.lives;
}

export function resetScoreAndLives() {
    gameState.score = 0;
    gameState.lives = 3;
}
