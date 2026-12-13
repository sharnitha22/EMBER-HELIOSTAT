
export const LEVEL_CONFIG = {
    1: {
        name: "The First Forge",
        difficulty: "Easy",
        timeLimit: 120,
        hazards: false,
        collectorCount: 1,
        description: "Learn to rotate mirrors and guide sunlight."
    },

    2: {
        name: "The Ember Storm",
        difficulty: "Medium",
        timeLimit: 120,
        hazards: true,
        collectorCount: 2,
        description: "Control mirrors while avoiding moving charcoal drafts."
    }
};

export function getLevelConfig(level) {
    return LEVEL_CONFIG[level] || null;
}
