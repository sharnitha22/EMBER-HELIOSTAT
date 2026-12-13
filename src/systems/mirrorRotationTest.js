import { Mirror } from "../entities/mirror.js";
import {
    rotateMirror,
    resetMirror
} from "./mirrorRotation.js";

export function testMirrorRotation() {
    console.log("TESTING MIRROR ROTATION");

    const mirror = new Mirror(300, 200);

    rotateMirror(mirror);

    console.assert(
        mirror.angle === 45,
        "Mirror rotation test failed"
    );

    rotateMirror(mirror);

    console.assert(
        mirror.angle === 90,
        "Second mirror rotation test failed"
    );

    resetMirror(mirror);

    console.assert(
        mirror.angle === 0,
        "Mirror reset test failed"
    );

    console.log("Mirror rotation tests completed!");

    return true;
}