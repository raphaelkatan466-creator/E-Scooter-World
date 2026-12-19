import test from 'node:test';
import assert from 'node:assert/strict';
import {SURFACE_CATALOG,getSurfaceAt,getSurfaceGripValue,getSurfaceRollingResistance} from '../src/gameplay/surface-materials.mjs';

test('road, sidewalk and off-road coordinates resolve to coherent surfaces',()=>{assert.equal(getSurfaceAt(0,0).id,'asphalt');assert.equal(getSurfaceAt(12.8,0).id,'sidewalk');assert.equal(getSurfaceAt(40,0).id,'grass');});
test('wetness reduces grip but never below a stable minimum',()=>{const dry=getSurfaceGripValue(SURFACE_CATALOG.asphalt);const wet=getSurfaceGripValue(SURFACE_CATALOG.asphalt,{wetness:1});assert.ok(wet<dry);assert.ok(wet>=.25);});
test('surface grip and rolling resistance are bounded',()=>{assert.equal(getSurfaceGripValue({grip:5}),1);assert.equal(getSurfaceGripValue({grip:-5}),.25);assert.equal(getSurfaceRollingResistance({rollingResistance:9}),3);});
test('unknown surface falls back to safe defaults',()=>{assert.ok(getSurfaceGripValue(null)>=.25);assert.ok(getSurfaceRollingResistance(null)>=.1);});

test('east district avenues and cross streets use road grip, not grass',()=>{assert.equal(getSurfaceAt(105,0).id,'asphalt');assert.equal(getSurfaceAt(145,60).id,'asphalt');assert.equal(getSurfaceAt(160,42).id,'asphalt');});
test('east district sidewalks resolve to concrete profiles',()=>{assert.equal(getSurfaceAt(95,0).id,'sidewalk');assert.equal(getSurfaceAt(115,0).id,'sidewalk');assert.equal(getSurfaceAt(135,0).id,'sidewalk');assert.equal(getSurfaceAt(155,0).id,'sidewalk');});
