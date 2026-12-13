import { Player } from "../entities/player.js";
import { handlePlayerMovement } from "./playerMovement.js";

export function testPlayerMovement() {
    console.log("TESTING PLAYER MOVEMENT");

    const player = new Player(100, 100);

    const canvas = {
        width: 960,
        height: 540
    };

    const keys = {
        ArrowRight: true
    };

    const oldX = player.x;

    handlePlayerMovement(player, keys, canvas);

    console.assert(
        player.x > oldX,
        "Player right movement test failed"
    );

    console.assert(
        player.x + player.width <= canvas.width,
        "Player canvas boundary test failed"
    );

    console.log("Player movement tests completed!");

    return true;
}