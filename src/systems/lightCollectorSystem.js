
export function updateLightCollectors(collectors, canvasWidth) {
    collectors.forEach((collector) => {
        collector.update(canvasWidth);
    });
}

export function drawLightCollectors(context, collectors) {
    collectors.forEach((collector) => {
        collector.draw(context);
    });
}

export function resetLightCollectors(collectors) {
    collectors.forEach((collector) => {
        collector.illuminated = false;
        collector.color = "#777777";
    });
}
