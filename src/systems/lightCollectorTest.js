
import { LightCollector } from "../entities/lightCollector.js";
import {
    updateLightCollectors,
    drawLightCollectors,
    resetLightCollectors
} from "./lightCollectorSystem.js";

export function testLightCollectorSystem() {
    console.log("TESTING LIGHT COLLECTOR SYSTEM");

    const collector = new LightCollector(100, 200);
    const collectors = [collector];

    const oldX = collector.x;
    updateLightCollectors(collectors, 960);

    console.assert(collector.x !== oldX, "Collector movement failed");

    collector.receiveLight();
    console.assert(collector.illuminated === true, "Light detection failed");

    resetLightCollectors(collectors);
    console.assert(collector.illuminated === false, "Collector reset failed");

    drawLightCollectors({
        fillRect() {},
        set fillStyle(value) {}
    }, collectors);

    console.log("LIGHT COLLECTOR TESTS COMPLETED!");
    return true;
}
