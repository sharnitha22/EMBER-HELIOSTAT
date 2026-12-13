
import { gameState } from "../core/stateManager.js";

export function drawGameHUD(context, canvas) {
    context.save();

    context.fillStyle = "#20130e";
    context.fillRect(0, 0, canvas.width, 55);

    context.fillStyle = "#ffe66d";
    context.font = "bold 20px Arial";

    context.fillText("EMBER HELIOSTAT", 20, 34);

    context.fillStyle = "#ffffff";
    context.font = "16px Arial";

    context.fillText("LEVEL: " + gameState.currentLevel, 320, 34);
    context.fillText("SCORE: " + gameState.score, 450, 34);
    context.fillText("LIVES: " + gameState.lives, 590, 34);
    context.fillText("TIME: " + gameState.timeRemaining, 720, 34);

    context.restore();
}

export function drawGameMessage(context, canvas, message) {
    context.save();

    context.fillStyle = "rgba(0, 0, 0, 0.75)";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = "#ffe66d";
    context.font = "bold 36px Arial";
    context.textAlign = "center";
    context.fillText(message, canvas.width / 2, canvas.height / 2);

    context.restore();
}
