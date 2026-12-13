import { GAME_CONFIG } from "../config/gameConfig.js";

export class LightCollector {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 45;
        this.height = 45;
        this.speed = GAME_CONFIG.gameplay.collectorSpeed;
        this.direction = 1;
        this.illuminated = false;
        this.color = "#777777";
    }

    update(canvasWidth) {
        this.x += this.speed * this.direction;

        if (this.x <= 0) {
            this.x = 0;
            this.direction = 1;
        } else if (this.x + this.width >= canvasWidth) {
            this.x = canvasWidth - this.width;
            this.direction = -1;
        }
    }

    receiveLight() {
        this.illuminated = true;
        this.color = GAME_CONFIG.display.sunlightColor;
    }

    stopReceivingLight() {
        this.illuminated = false;
        this.color = "#777777";
    }

    draw(context) {
        context.save();

        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        context.fillStyle = this.illuminated ? "#ffe66d" : "#454545";
        context.shadowColor = this.illuminated ? "#ffe66d" : "transparent";
        context.shadowBlur = this.illuminated ? 22 : 0;

        context.beginPath();
        context.arc(centerX, centerY, this.width / 2, 0, Math.PI * 2);
        context.fill();

        context.shadowBlur = 0;
        context.strokeStyle = this.illuminated ? "#fff8c9" : "#a0a0a0";
        context.lineWidth = 3;
        context.beginPath();
        context.arc(centerX, centerY, this.width / 2 - 5, 0, Math.PI * 2);
        context.stroke();

        context.fillStyle = this.illuminated ? "#fffdf0" : "#777777";
        context.beginPath();
        context.arc(centerX, centerY, 7, 0, Math.PI * 2);
        context.fill();

        context.restore();
    }
}