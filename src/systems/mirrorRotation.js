export function rotateMirror(mirror) {
    if (!mirror) {
        console.error("Mirror not found!");
        return false;
    }

    mirror.rotate();

    console.log("Mirror rotated to:", mirror.angle, "degrees");

    return true;
}

export function resetMirror(mirror) {
    if (!mirror) {
        return false;
    }

    mirror.angle = 0;

    console.log("Mirror reset to 0 degrees");

    return true;
}