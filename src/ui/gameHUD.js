import { gameState } from "../core/stateManager.js";

export function drawGameHUD(context, canvas) {
    context.save();

    context.fillStyle = "rgba(25, 13, 8, 0.96)";
    context.fillRect(0, 0, canvas.width, 62);

    context.strokeStyle = "#a65324";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, 61);
    context.lineTo(canvas.width, 61);
    context.stroke();

    context.fillStyle = "#ffad45";
    context.font = "bold 21px Arial";
    context.textAlign = "left";
    context.fillText("EMBER HELIOSTAT", 18, 27);

    context.fillStyle = "#f7e7c8";
    context.font = "bold 16px Arial";
    context.fillText("LEVEL " + gameState.currentLevel, 330, 27);
    context.fillText("SCORE " + gameState.score, 445, 27);

    context.fillStyle = gameState.lives <= 1 ? "#ff654f" : "#ffffff";
    context.fillText("LIVES " + gameState.lives, 575, 27);

    context.fillStyle = gameState.timeRemaining <= 15 ? "#ff654f" : "#ffffff";
    context.fillText("TIME " + gameState.timeRemaining + "s", 700, 27);

    context.fillStyle = "#d6a477";
    context.font = "12px Arial";
    context.fillText("MOVE: ARROWS / WASD     ROTATE MIRROR: SPACE     PAUSE: ESC     RESTART: R", 18, 49);

    context.restore();
}

export function drawGameMessage(context, canvas, message) {
    context.save();

    context.fillStyle = "rgba(0, 0, 0, 0.78)";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.textAlign = "center";
    context.fillStyle = "#ffe66d";
    context.font = "bold 36px Arial";
    context.shadowColor = "#ff8c32";
    context.shadowBlur = 16;
    context.fillText(message, canvas.width / 2, canvas.height / 2);

    context.shadowBlur = 0;
    context.fillStyle = "#ffffff";
    context.font = "18px Arial";

    if (message.includes("COMPLETE")) {
        context.fillText("Press N to continue to the next level", canvas.width / 2, canvas.height / 2 + 42);
    } else if (message.includes("WIN") || message.includes("OVER")) {
        context.fillText("Press R to play again", canvas.width / 2, canvas.height / 2 + 42);
    } else if (message.includes("PAUSED")) {
        context.fillText("Press ESC to resume", canvas.width / 2, canvas.height / 2 + 42);
    }

    context.restore();
}