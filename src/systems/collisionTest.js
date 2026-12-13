
import { checkCollision } from "./collisionSystem.js";

export function testCollisionSystem() {
    console.log("TESTING COLLISION SYSTEM");

    const objectA = { x: 10, y: 10, width: 40, height: 40 };
    const objectB = { x: 30, y: 30, width: 40, height: 40 };
    const objectC = { x: 100, y: 100, width: 20, height: 20 };

    console.assert(checkCollision(objectA, objectB), "Collision failed");
    console.assert(!checkCollision(objectA, objectC), "False collision detected");

    console.log("COLLISION TESTS COMPLETED!");
    return true;
}
