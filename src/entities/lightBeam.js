export class LightBeam {
    constructor(x, y, length = 200, angle = 0) {
        this.x = x;
        this.y = y;
        this.length = length;
        this.angle = angle;
        this.color = "#ffe66d";
        this.width = 5;
        this.active = true;
    }

    rotate(angle) {
        this.angle = angle;
    }

    draw(context) {
        if (!this.active) return;

        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.angle * Math.PI / 180);

        context.strokeStyle = this.color;
        context.lineWidth = this.width;
        context.shadowColor = this.color;
        context.shadowBlur = 12;

        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(this.length, 0);
        context.stroke();

        context.restore();
    }
}