import { Mirror } from "../entities/mirror.js";
import { handleMirrorControl } from "./mirrorControl.js";

export function testMirrorControl() {
    console.log("TESTING MIRROR KEYBOARD CONTROLS");

    const mirror = new Mirror(300, 200);
    const keys = { Space: true };

    handleMirrorControl(mirror, keys);

    console.assert(
        mirror.angle === 45,
        "Space key rotation test failed"
    );

    // Holding Space should not rotate again.
    handleMirrorControl(mirror, keys);

    console.assert(
        mirror.angle === 45,
        "Mirror rotated more than once while holding Space"
    );

    // Release and press Space again.
    keys.Space = false;
    handleMirrorControl(mirror, keys);

    keys.Space = true;
    handleMirrorControl(mirror, keys);

    console.assert(
        mirror.angle === 90,
        "Second Space key press test failed"
    );

    console.log("Mirror keyboard control tests completed!");

    return true;
}