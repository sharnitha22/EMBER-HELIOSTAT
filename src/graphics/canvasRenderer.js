import { GAME_CONFIG } from "../config/gameConfig.js";

export function initializeCanvas(canvasId = "game-canvas") {
    const canvas = document.getElementById(canvasId);

    if (!canvas) {
        throw new Error("Game canvas not found!");
    }

    canvas.width = GAME_CONFIG.canvas.width;
    canvas.height = GAME_CONFIG.canvas.height;

    const context = canvas.getContext("2d");

    if (!context) {
        throw new Error("Unable to create canvas context!");
    }

    return { canvas, context };
}

export function clearCanvas(context, canvas) {
    context.clearRect(0, 0, canvas.width, canvas.height);
}

export function drawBackground(context, canvas) {
    context.fillStyle = GAME_CONFIG.display.backgroundColor;
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = GAME_CONFIG.display.forgeColor;
    context.fillRect(0, canvas.height - 70, canvas.width, 70);
}

export function drawGrid(context, canvas) {
    context.strokeStyle = "rgba(255, 255, 255, 0.05)";
    context.lineWidth = 1;

    for (let x = 0; x <= canvas.width; x += 48) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, canvas.height);
        context.stroke();
    }

    for (let y = 0; y <= canvas.height; y += 48) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(canvas.width, y);
        context.stroke();
    }
}

export function drawForgeScene(context, canvas) {
    drawBackground(context, canvas);
    drawGrid(context, canvas);

    context.fillStyle = GAME_CONFIG.display.emberColor;
    context.beginPath();
    context.arc(100, canvas.height - 70, 18, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#70452c";
    context.fillRect(650, canvas.height - 150, 180, 80);

    context.fillStyle = "#d18b45";
    context.fillRect(690, canvas.height - 190, 100, 40);

    context.fillStyle = GAME_CONFIG.display.sunlightColor;
    context.font = "bold 24px Arial";
    context.fillText("EMBER HELIOSTAT", 30, 45);
}