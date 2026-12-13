
import { drawGameHUD, drawGameMessage } from "./gameHUD.js";

export function testGameHUD() {
    console.log("TESTING GAME HUD");

    const context = {
        save() {},
        restore() {},
        fillRect() {},
        fillText() {},
        set fillStyle(value) {},
        set font(value) {},
        set textAlign(value) {}
    };

    const canvas = { width: 960, height: 540 };

    drawGameHUD(context, canvas);
    drawGameMessage(context, canvas, "LEVEL COMPLETE");

    console.log("GAME HUD TESTS COMPLETED!");
    return true;
}
