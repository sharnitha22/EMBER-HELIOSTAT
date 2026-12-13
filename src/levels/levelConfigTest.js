
import { getLevelConfig } from "./levelConfig.js";

export function testLevelConfig() {
    console.log("TESTING LEVEL CONFIGURATION");

    const level1 = getLevelConfig(1);
    const level2 = getLevelConfig(2);

    console.assert(level1 !== null, "Level 1 configuration missing");
    console.assert(level2 !== null, "Level 2 configuration missing");
    console.assert(level1.hazards === false, "Level 1 hazard setting failed");
    console.assert(level2.hazards === true, "Level 2 hazard setting failed");
    console.assert(getLevelConfig(3) === null, "Invalid level test failed");

    console.log("LEVEL CONFIGURATION TESTS COMPLETED!");
    return true;
}
