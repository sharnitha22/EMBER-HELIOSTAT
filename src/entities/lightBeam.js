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

        const beamGradient = context.createLinearGradient(
            0, 0, this.length, 0
        );
        beamGradient.addColorStop(0, "rgba(255,255,210,0.95)");
        beamGradient.addColorStop(0.65, "rgba(255,230,109,0.85)");
        beamGradient.addColorStop(1, "rgba(255,157,53,0.25)");

        context.strokeStyle = beamGradient;
        context.lineWidth = this.width;
        context.lineCap = "round";
        context.shadowColor = this.color;
        context.shadowBlur = 18;

        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(this.length, 0);
        context.stroke();

        context.shadowBlur = 0;
        context.fillStyle = "#fff7bd";
        context.beginPath();
        context.arc(this.length, 0, 4, 0, Math.PI * 2);
        context.fill();

        context.restore();
    }
}