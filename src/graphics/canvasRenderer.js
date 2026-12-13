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
    const background = context.createLinearGradient(0, 0, 0, canvas.height);
    background.addColorStop(0, "#120d0b");
    background.addColorStop(0.72, "#2b170f");
    background.addColorStop(1, "#4a2414");

    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = "#3b2116";
    context.fillRect(0, canvas.height - 70, canvas.width, 70);
}

export function drawGrid(context, canvas) {
    context.strokeStyle = "rgba(255, 210, 150, 0.045)";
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

function drawFurnace(context, canvas) {
    context.save();

    context.fillStyle = "#5a3020";
    context.fillRect(55, canvas.height - 175, 125, 105);

    context.fillStyle = "#1a0d09";
    context.fillRect(75, canvas.height - 145, 85, 75);

    context.shadowColor = "#ff642b";
    context.shadowBlur = 24;
    context.fillStyle = "#ff7b2f";
    context.beginPath();
    context.ellipse(117, canvas.height - 86, 30, 17, 0, 0, Math.PI * 2);
    context.fill();

    context.shadowBlur = 0;
    context.fillStyle = "#ffd36a";
    context.beginPath();
    context.ellipse(117, canvas.height - 88, 13, 9, 0, 0, Math.PI * 2);
    context.fill();

    context.restore();
}

function drawAnvil(context, canvas) {
    context.save();
    context.fillStyle = "#70452c";
    context.fillRect(650, canvas.height - 150, 180, 80);
    context.fillStyle = "#d18b45";
    context.fillRect(690, canvas.height - 190, 100, 40);
    context.fillStyle = "#f0b76d";
    context.fillRect(705, canvas.height - 195, 70, 8);
    context.restore();
}

function drawSparks(context, canvas) {
    const sparks = [
        [225, 120, 3], [280, 185, 2], [520, 105, 2],
        [870, 160, 3], [900, 280, 2], [410, 330, 2]
    ];

    context.save();
    context.fillStyle = "#ffad45";
    context.shadowColor = "#ff6a24";
    context.shadowBlur = 10;

    sparks.forEach(([x, y, radius]) => {
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
    });

    context.restore();
}

export function drawForgeScene(context, canvas) {
    drawBackground(context, canvas);
    drawGrid(context, canvas);
    drawFurnace(context, canvas);
    drawAnvil(context, canvas);
    drawSparks(context, canvas);

    context.save();
    context.fillStyle = GAME_CONFIG.display.emberColor;
    context.font = "bold 22px Arial";
    context.fillText("THE FORGE", 210, canvas.height - 28);
    context.restore();
}