import { rotateMirror } from "./mirrorRotation.js";

export function handleMirrorControl(mirror, keys) {
    if (keys.Space && !mirror.wasRotated) {
        rotateMirror(mirror);
        mirror.wasRotated = true;
    }

    if (!keys.Space) {
        mirror.wasRotated = false;
    }
}