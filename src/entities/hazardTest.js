
import { CharcoalHazard } from "./charcoalHazard.js";

export function testHazard() {
    console.log("TESTING CHARCOAL HAZARD");

    const hazard = new CharcoalHazard(100, 100);
    const oldX = hazard.x;

    hazard.update(960);

    console.assert(hazard.x !== oldX, "Hazard movement failed");
    console.assert(hazard.width > 0, "Hazard size test failed");

    console.log("HAZARD TESTS COMPLETED!");
    return true;
}
