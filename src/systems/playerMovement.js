export function handlePlayerMovement(player, keys, canvas) {
    if (keys.ArrowUp || keys.w || keys.W) {
        player.move("up");
    }

    if (keys.ArrowDown || keys.s || keys.S) {
        player.move("down");
    }

    if (keys.ArrowLeft || keys.a || keys.A) {
        player.move("left");
    }

    if (keys.ArrowRight || keys.d || keys.D) {
        player.move("right");
    }

    // Keep the player inside the canvas
    player.x = Math.max(
        0,
        Math.min(player.x, canvas.width - player.width)
    );

    player.y = Math.max(
        0,
        Math.min(player.y, canvas.height - player.height)
    );
}