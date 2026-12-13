
export function checkCollision(a, b) {
    if (!a || !b) return false;

    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

export function handlePlayerCollision(player, hazards) {
    return hazards.some(hazard => checkCollision(player, hazard));
}

export function handleCollectorCollision(collector, player) {
    return checkCollision(collector, player);
}
