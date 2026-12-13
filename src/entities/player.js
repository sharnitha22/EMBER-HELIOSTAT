import { GAME_CONFIG } from "../config/gameConfig.js";

export class Player {
    constructor(x = 100, y = 250) {
        this.x = x;
        this.y = y;
        this.width = GAME_CONFIG.player.width;
        this.height = GAME_CONFIG.player.height;
        this.speed = GAME_CONFIG.player.speed;
        this.color = "#e87532";
        this.facing = "right";
    }

    move(direction) {
        if (direction === "up") this.y -= this.speed;
        if (direction === "down") this.y += this.speed;
        if (direction === "left") {
            this.x -= this.speed;
            this.facing = "left";
        }
        if (direction === "right") {
            this.x += this.speed;
            this.facing = "right";
        }
    }

    draw(context) {
        context.save();

        context.shadowColor = "#ff7b32";
        context.shadowBlur = 12;
        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.width, this.height);

        context.shadowBlur = 0;
        context.fillStyle = "#512414";
        const eyeX = this.facing === "right"
            ? this.x + this.width - 12
            : this.x + 7;
        context.fillRect(eyeX, this.y + 10, 5, 5);

        context.fillStyle = "#ffc078";
        context.fillRect(
            this.x + 7,
            this.y + this.height - 8,
            this.width - 14,
            4
        );

        context.restore();
    }

    reset(x = 100, y = 250) {
        this.x = x;
        this.y = y;
        this.facing = "right";
    }
}