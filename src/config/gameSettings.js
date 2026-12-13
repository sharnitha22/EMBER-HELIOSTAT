
export const GAME_SETTINGS = {
    controls: {
        moveUp: "ArrowUp",
        moveDown: "ArrowDown",
        moveLeft: "ArrowLeft",
        moveRight: "ArrowRight",
        rotateMirror: "Space",
        pause: "Escape",
        restart: "KeyR"
    },

    mirror: {
        rotationStep: 45,
        minimumAngle: 0,
        maximumAngle: 360
    },

    collector: {
        illuminationRequired: true,
        movementEnabled: true
    },

    difficulty: {
        level1: "Easy",
        level2: "Medium"
    },

    audio: {
        enabled: true,
        masterVolume: 0.7
    }
};
