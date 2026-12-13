export function handlePlayerMovement(player, keys, canvas) {
    if (!player || !canvas) return;

    let moveX = 0;
    let moveY = 0;

    if (keys.ArrowUp || keys.w || keys.W || keys.KeyW) moveY -= 1;
    if (keys.ArrowDown || keys.s || keys.S || keys.KeyS) moveY += 1;
    if (keys.ArrowLeft || keys.a || keys.A || keys.KeyA) moveX -= 1;
    if (keys.ArrowRight || keys.d || keys.D || keys.KeyD) moveX += 1;

    if (moveX !== 0 || moveY !== 0) {
        const magnitude = Math.hypot(moveX, moveY);
        moveX /= magnitude;
        moveY /= magnitude;

        player.x += moveX * player.speed;
        player.y += moveY * player.speed;

        if (moveX < 0) player.facing = "left";
        if (moveX > 0) player.facing = "right";
    }

    player.x = Math.max(0, Math.min(player.x, canvas.width - player.width));
    player.y = Math.max(62, Math.min(player.y, canvas.height - player.height));
}