
import { LightBeam } from "../entities/lightBeam.js";
import { LightCollector } from "../entities/lightCollector.js";
import { detectLightBeam, updateLightDetection } from "./lightDetection.js";

export function testLightDetection() {
    console.log("TESTING LIGHT DETECTION");

    const beam = new LightBeam(100, 100, 200, 0);
    const collector = new LightCollector(250, 80);

    console.assert(
        detectLightBeam(beam, collector) === true,
        "Light detection failed"
    );

    updateLightDetection(beam, [collector]);

    console.assert(
        collector.illuminated === true,
        "Collector illumination failed"
    );

    console.log("LIGHT DETECTION TESTS COMPLETED!");
    return true;
}
