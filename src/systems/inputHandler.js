export const keys = {};

let inputInitialized = false;

function clearPressedKeys() {
    Object.keys(keys).forEach((key) => {
        keys[key] = false;
    });
}

export function initializeInput() {
    if (inputInitialized) {
        console.warn("Keyboard input is already initialized.");
        return;
    }

    window.addEventListener("keydown", (event) => {
        keys[event.key] = true;
        keys[event.code] = true;

        if (
            event.code === "Space" ||
            event.key.startsWith("Arrow")
        ) {
            event.preventDefault();
        }
    });

    window.addEventListener("keyup", (event) => {
        keys[event.key] = false;
        keys[event.code] = false;
    });

    window.addEventListener("blur", clearPressedKeys);

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) clearPressedKeys();
    });

    inputInitialized = true;
    console.log("Keyboard controls initialized safely!");
}