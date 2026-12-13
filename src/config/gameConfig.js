
export const GAME_CONFIG = {
    title: "EMBER HELIOSTAT",

    canvas: {
        width: 960,
        height: 540
    },

    levels: {
        total: 2,
        firstLevel: 1,
        lastLevel: 2
    },

    gameplay: {
        startingLives: 3,
        startingScore: 0,
        timeLimit: 120,
        mirrorRotationAngle: 45,
        collectorSpeed: 1.5
    },

    player: {
        speed: 4,
        width: 40,
        height: 40
    },

    display: {
        backgroundColor: "#17100d",
        forgeColor: "#3b2116",
        emberColor: "#ff9d35",
        sunlightColor: "#ffe66d",
        mirrorColor: "#b9c7d9"
    }
};
