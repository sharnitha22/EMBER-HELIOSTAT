import { GAME_CONFIG } from "../config/gameConfig.js";

export class Mirror {
    constructor(x, y, angle = 0) {
        this.x = x;
        this.y = y;
        this.width = 70;
        this.height = 12;
        this.angle = angle;
        this.rotationStep = GAME_CONFIG.gameplay.mirrorRotationAngle;
        this.color = GAME_CONFIG.display.mirrorColor;
    }

    rotate() {
        this.angle = (this.angle + this.rotationStep) % 360;
    }

    draw(context) {
        context.save();

        context.translate(
            this.x + this.width / 2,
            this.y + this.height / 2
        );

        context.rotate(this.angle * Math.PI / 180);

        context.fillStyle = this.color;
        context.fillRect(
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );

        context.restore();
    }
}