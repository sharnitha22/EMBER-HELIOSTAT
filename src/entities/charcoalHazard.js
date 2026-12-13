
export class CharcoalHazard {
    constructor(x, y, speed = 2) {
        this.x = x;
        this.y = y;
        this.width = 35;
        this.height = 35;
        this.speed = speed;
        this.direction = 1;
        this.color = "#a34224";
    }

    update(canvasWidth) {
        this.x += this.speed * this.direction;

        if (this.x <= 0 || this.x + this.width >= canvasWidth) {
            this.direction *= -1;
        }
    }

    draw(context) {
        context.fillStyle = this.color;
        context.fillRect(this.x, this.y, this.width, this.height);
    }
}

