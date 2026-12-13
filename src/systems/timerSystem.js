
import { gameState } from "../core/stateManager.js";

let timerInterval = null;

export function updateTimer() {
    if (gameState.timeRemaining > 0) {
        gameState.timeRemaining--;
    }

    if (gameState.timeRemaining <= 0) {
        gameState.timeRemaining = 0;
        stopTimer();
        console.log("TIME UP!");
        return false;
    }

    return true;
}

export function startTimer() {
    stopTimer();

    timerInterval = setInterval(() => {
        updateTimer();
    }, 1000);

    console.log("Game timer started!");
}

export function stopTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

export function resetTimer(seconds = 120) {
    stopTimer();
    gameState.timeRemaining = seconds;
}
