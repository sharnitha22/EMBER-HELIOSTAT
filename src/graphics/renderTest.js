import {
    initializeCanvas,
    clearCanvas,
    drawForgeScene
} from "./canvasRenderer.js";

export function testCanvasRendering() {
    console.log("TESTING EMBER HELIOSTAT CANVAS");

    const { canvas, context } = initializeCanvas();

    clearCanvas(context, canvas);
    drawForgeScene(context, canvas);

    console.log("Canvas rendering test completed successfully!");

    return true;
}