
import { gameState } from "../core/stateManager.js";
import {
    updateTimer,
    resetTimer,
    stopTimer
} from "./timerSystem.js";

export function testTimerSystem() {
    console.log("TESTING GAME TIMER");

    resetTimer(10);

    console.assert(gameState.timeRemaining === 10, "Timer reset failed");

    updateTimer();

    console.assert(gameState.timeRemaining === 9, "Timer update failed");

    resetTimer(1);
    updateTimer();

    console.assert(gameState.timeRemaining === 0, "Timer completion failed");

    stopTimer();
    resetTimer(120);

    console.log("GAME TIMER TESTS COMPLETED!");
    return true;
}
