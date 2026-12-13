export const keys = {};

export function initializeInput() {
    window.addEventListener("keydown", (event) => {
        keys[event.key] = true;

        if (event.key.startsWith("Arrow")) {
            event.preventDefault();
        }
    });

    window.addEventListener("keyup", (event) => {
        keys[event.key] = false;
    });

    console.log("Keyboard controls initialized!");
}