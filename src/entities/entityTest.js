import { Player } from "./player.js";
import { Mirror } from "./mirror.js";
import { LightCollector } from "./lightCollector.js";

export function testGameEntities() {
    console.log("TESTING EMBER HELIOSTAT GAME ENTITIES");

    const player = new Player();
    const mirror = new Mirror(300, 200);
    const collector = new LightCollector(500, 250);

    console.assert(player.width > 0, "Player test failed");
    console.assert(mirror.angle === 0, "Mirror test failed");
    console.assert(
        collector.illuminated === false,
        "Collector test failed"
    );

    mirror.rotate();

    console.assert(
        mirror.angle === 45,
        "Mirror rotation test failed"
    );

    console.log("Player, mirror and collector tests completed!");

    return true;
}