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

        context.shadowColor = "#a8e7ff";
        context.shadowBlur = 15;
        context.fillStyle = "#829bad";
        context.fillRect(
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );

        context.shadowBlur = 0;
        const shine = context.createLinearGradient(
            0, -this.height / 2, 0, this.height / 2
        );
        shine.addColorStop(0, "#ffffff");
        shine.addColorStop(0.5, "#d8f5ff");
        shine.addColorStop(1, "#718da5");
        context.fillStyle = shine;
        context.fillRect(
            -this.width / 2 + 3,
            -this.height / 2 + 2,
            this.width - 6,
            this.height - 4
        );

        context.fillStyle = "#fff3a6";
        context.beginPath();
        context.arc(this.width / 2 - 8, 0, 3, 0, Math.PI * 2);
        context.fill();

        context.restore();
    }
}