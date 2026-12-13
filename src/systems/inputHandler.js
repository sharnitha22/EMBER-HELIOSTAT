export const keys = {};

export function initializeInput() {
    window.addEventListener("keydown", (event) => {
        keys[event.key] = true;
        keys[event.code] = true;

        if (event.key.startsWith("Arrow") || event.code === "Space") {
            event.preventDefault();
        }
    });

    window.addEventListener("keyup", (event) => {
        keys[event.key] = false;
        keys[event.code] = false;
    });

    console.log("Keyboard controls initialized!");
}