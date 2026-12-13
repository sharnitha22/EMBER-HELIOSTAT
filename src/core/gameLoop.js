
import { GAME_CONFIG } from "../config/gameConfig.js";

import { Player } from "../entities/player.js";
import { Mirror } from "../entities/mirror.js";
import { LightBeam } from "../entities/lightBeam.js";
import { LightCollector } from "../entities/lightCollector.js";
import { CharcoalHazard } from "../entities/charcoalHazard.js";

import { drawForgeScene } from "../graphics/canvasRenderer.js";
import { drawGameHUD, drawGameMessage } from "../ui/gameHUD.js";

import { keys } from "../systems/inputHandler.js";
import { handlePlayerMovement } from "../systems/playerMovement.js";
import { handleMirrorControl } from "../systems/mirrorControl.js";
import { updateLightCollectors } from "../systems/lightCollectorSystem.js";
import { updateLightDetection } from "../systems/lightDetection.js";
import { checkCollision } from "../systems/collisionSystem.js";
import { addScore, loseLife } from "../systems/scoreSystem.js";
import { togglePause } from "../systems/pauseSystem.js";

import { startGame } from "./gameController.js";
import { gameState, changeGameState } from "./stateManager.js";
import { GAME_STATES } from "./gameState.js";

let canvas;
let context;
let player;
let mirror;
let beam;
let collectors = [];
let hazards = [];
let animationId;
let lastTime = 0;
let timerElapsed = 0;
let collisionCooldown = 0;
let previousIllumination = [];
let escapeWasPressed = false;
let restartWasPressed = false;
let nextLevelWasPressed = false;

function createObjects() {
    player = new Player(80, 400);
    mirror = new Mirror(350, 220);
    beam = new LightBeam(385, 226, 450, 0);

    collectors = [
        new LightCollector(650, 200),
        new LightCollector(750, 350)
    ];

    hazards = gameState.currentLevel === 2
        ? [
            new CharcoalHazard(250, 120, 2),
            new CharcoalHazard(550, 300, 3)
        ]
        : [];

    previousIllumination = collectors.map(() => false);
    collisionCooldown = 0;
    timerElapsed = 0;
}

function update(deltaTime) {

    // FIX: Check Escape before returning from paused state.
    const escapePressed = Boolean(keys.Escape);

    if (escapePressed && !escapeWasPressed) {
        togglePause();
    }

    escapeWasPressed = escapePressed;

    // Stop gameplay updates while paused.
    if (gameState.currentState === GAME_STATES.PAUSED) {
        return;
    }

    // Move to Level 2 after completing Level 1.
    if (gameState.currentState === GAME_STATES.LEVEL_COMPLETE) {
        if (keys.KeyN && !nextLevelWasPressed) {
            nextLevelWasPressed = true;
            startGameLoop(2);
        }

        if (!keys.KeyN) {
            nextLevelWasPressed = false;
        }

        return;
    }

    // Restart after winning or losing.
    if (
        gameState.currentState === GAME_STATES.WON ||
        gameState.currentState === GAME_STATES.LOST
    ) {
        if (keys.KeyR && !restartWasPressed) {
            restartWasPressed = true;
            startGameLoop(gameState.currentLevel);
        }

        if (!keys.KeyR) {
            restartWasPressed = false;
        }

        return;
    }

    if (gameState.currentState !== GAME_STATES.PLAYING) {
        return;
    }

    // Player and mirror controls.
    handlePlayerMovement(player, keys, canvas);
    handleMirrorControl(mirror, keys);

    // Update light beam.
    beam.x = mirror.x + mirror.width / 2;
    beam.y = mirror.y + mirror.height / 2;
    beam.rotate(mirror.angle);

    // Update moving objects.
    updateLightCollectors(collectors, canvas.width);
    hazards.forEach(hazard => hazard.update(canvas.width));

    // Detect light reaching collectors.
    updateLightDetection(beam, collectors);

    collectors.forEach((collector, index) => {
        if (
            collector.illuminated &&
            !previousIllumination[index]
        ) {
            addScore(10);
        }

        previousIllumination[index] = collector.illuminated;
    });

    // Game timer.
    timerElapsed += deltaTime;

    if (timerElapsed >= 1000) {
        const seconds = Math.floor(timerElapsed / 1000);

        gameState.timeRemaining = Math.max(
            0,
            gameState.timeRemaining - seconds
        );

        timerElapsed %= 1000;
    }

    if (gameState.timeRemaining <= 0) {
        changeGameState(GAME_STATES.LOST);
        return;
    }

    // Hazard collision detection.
    collisionCooldown -= deltaTime;

    if (collisionCooldown <= 0) {
        const hit = hazards.some(
            hazard => checkCollision(player, hazard)
        );

        if (hit) {
            loseLife();
            collisionCooldown = 1000;

            if (gameState.lives <= 0) {
                changeGameState(GAME_STATES.LOST);
                return;
            }
        }
    }

    // Level completion.
    if (
        collectors.length > 0 &&
        collectors.every(collector => collector.illuminated)
    ) {
        if (gameState.currentLevel === 1) {
            changeGameState(GAME_STATES.LEVEL_COMPLETE);
        } else {
            changeGameState(GAME_STATES.WON);
        }
    }

    // Restart current level.
    if (keys.KeyR && !restartWasPressed) {
        restartWasPressed = true;
        startGameLoop(gameState.currentLevel);
    }

    if (!keys.KeyR) {
        restartWasPressed = false;
    }
}

function render() {
    drawForgeScene(context, canvas);

    beam.draw(context);
    mirror.draw(context);

    collectors.forEach(collector => collector.draw(context));
    hazards.forEach(hazard => hazard.draw(context));

    player.draw(context);
    drawGameHUD(context, canvas);

    if (gameState.currentState === GAME_STATES.PAUSED) {
        drawGameMessage(context, canvas, "GAME PAUSED");
    }

    if (gameState.currentState === GAME_STATES.LEVEL_COMPLETE) {
        drawGameMessage(
            context,
            canvas,
            "LEVEL 1 COMPLETE - PRESS N"
        );
    }

    if (gameState.currentState === GAME_STATES.WON) {
        drawGameMessage(context, canvas, "YOU WIN!");
    }

    if (gameState.currentState === GAME_STATES.LOST) {
        drawGameMessage(
            context,
            canvas,
            "GAME OVER - PRESS R"
        );
    }
}

function gameLoop(timestamp) {
    const deltaTime = lastTime
        ? timestamp - lastTime
        : 0;

    lastTime = timestamp;

    update(deltaTime);
    render();

    animationId = requestAnimationFrame(gameLoop);
}

export function startGameLoop(level = 1) {
    if (!canvas) {
        canvas = document.getElementById("game-canvas");

        if (!canvas) {
            console.error("Game canvas not found!");
            return;
        }

        canvas.width = GAME_CONFIG.canvas.width;
        canvas.height = GAME_CONFIG.canvas.height;
        context = canvas.getContext("2d");
    }

    if (animationId) {
        cancelAnimationFrame(animationId);
    }

    startGame(level);
    createObjects();

    lastTime = 0;
    escapeWasPressed = false;
    nextLevelWasPressed = false;
    restartWasPressed = false;

    animationId = requestAnimationFrame(gameLoop);

    console.log("LEVEL", level, "STARTED!");
}
