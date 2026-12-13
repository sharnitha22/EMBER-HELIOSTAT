import { GAME_CONFIG } from "../config/gameConfig.js";

export class Player {
    constructor(x = 100, y = 250) {
        this.x = x;
        this.y = y;
        this.width = GAME_CONFIG.player.width;
        this.height = GAME_CONFIG.player.height;
        this.speed = GAME_CONFIG.player.speed;
        this.color = "#e87532";
    }

    move(direction) {
        if (direction === "up") this.y -= this.speed;
        if (direction === "down") this.y += this.speed;
        if (direction === "left") this.x -= this.speed;
        if (direction === "right") this.x += this.speed;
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

    reset(x = 100, y = 250) {
        this.x = x;
        this.y = y;
    }
}