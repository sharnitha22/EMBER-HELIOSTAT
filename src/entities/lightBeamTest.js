import { LightBeam } from "./lightBeam.js";

export function testLightBeam() {
    console.log("TESTING LIGHT BEAM");

    const beam = new LightBeam(100, 100);

    console.assert(beam.active === true, "Beam activation test failed");
    console.assert(beam.length === 200, "Beam length test failed");

    beam.rotate(45);

    console.assert(
        beam.angle === 45,
        "Beam rotation test failed"
    );

    console.log("Light beam tests completed!");

    return true;
}
