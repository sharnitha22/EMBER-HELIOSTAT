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

        if (this.x <= 0 || this.x + this.width >= canvasWidth) {
            this.direction *= -1;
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
        context.fillStyle = this.color;
        context.fillRect(
            this.x,
            this.y,
            this.width,
            this.height
        );
    }
}