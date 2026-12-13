export const GAME_STATES = {
    MENU: "menu",
    PLAYING: "playing",
    PAUSED: "paused",
    LEVEL_COMPLETE: "level-complete",
    WON: "won",
    LOST: "lost"
};

export const initialGameState = {
    currentState: GAME_STATES.MENU,
    currentLevel: 1,
    score: 0,
    lives: 3,
    timeRemaining: 120,
    isGameRunning: false
};