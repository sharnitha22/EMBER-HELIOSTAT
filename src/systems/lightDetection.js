
export function detectLightBeam(beam, collector) {
    if (!beam || !collector || !beam.active) {
        return false;
    }

    const angle = beam.angle * Math.PI / 180;

    const endX = beam.x + Math.cos(angle) * beam.length;
    const endY = beam.y + Math.sin(angle) * beam.length;

    const centerX = collector.x + collector.width / 2;
    const centerY = collector.y + collector.height / 2;

    const dx = endX - beam.x;
    const dy = endY - beam.y;

    const lengthSquared = dx * dx + dy * dy;

    const t = Math.max(0, Math.min(1,
        ((centerX - beam.x) * dx + (centerY - beam.y) * dy) / lengthSquared
    ));

    const closestX = beam.x + t * dx;
    const closestY = beam.y + t * dy;

    const distance = Math.hypot(centerX - closestX, centerY - closestY);

    return distance <= collector.width / 2 + 8;
}

export function updateLightDetection(beam, collectors) {
    collectors.forEach((collector) => {
        if (detectLightBeam(beam, collector)) {
            collector.receiveLight();
        } else {
            collector.stopReceivingLight();
        }
    });
}
