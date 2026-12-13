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

        if (this.x <= 0) {
            this.x = 0;
            this.direction = 1;
        } else if (this.x + this.width >= canvasWidth) {
            this.x = canvasWidth - this.width;
            this.direction = -1;
        }
    }

    draw(context) {
        context.save();

        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;

        context.shadowColor = "#ff4b16";
        context.shadowBlur = 18;
        context.fillStyle = this.color;
        context.beginPath();
        context.arc(cx, cy, this.width / 2, 0, Math.PI * 2);
        context.fill();

        context.shadowBlur = 0;
        context.fillStyle = "#ff8a35";
        context.beginPath();
        context.arc(cx - 5, cy - 4, 7, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = "#ffd16a";
        context.beginPath();
        context.arc(cx + 6, cy + 6, 4, 0, Math.PI * 2);
        context.fill();

        context.restore();
    }
}