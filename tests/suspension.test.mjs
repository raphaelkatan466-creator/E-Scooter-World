import test from 'node:test';
import assert from 'node:assert/strict';
import {createSuspension,stepSuspension} from '../src/gameplay/suspension.mjs';
test('suspension stays within travel limits under sustained load',()=>{const s=createSuspension();for(let i=0;i<240;i++)stepSuspension(s,{dt:1/120,longitudinalAccel:-8,grip:.7,x:4,z:12,wheelieAngle:.2});assert.ok(s.front>=-.025&&s.front<=.06);assert.ok(s.rear>=-.018&&s.rear<=.045);});
test('braking compresses front more than rear after settling',()=>{const s=createSuspension();let r;for(let i=0;i<240;i++)r=stepSuspension(s,{dt:1/120,longitudinalAccel:-7,grip:.98,x:0,z:0});assert.ok(r.front>r.rear);});
test('acceleration transfers load toward rear',()=>{const s=createSuspension();let r;for(let i=0;i<240;i++)r=stepSuspension(s,{dt:1/120,longitudinalAccel:4,grip:.98,x:0,z:0});assert.ok(r.rear>r.front);});
test('suspension returns smoothly toward neutral when load stops',()=>{const s=createSuspension();for(let i=0;i<120;i++)stepSuspension(s,{dt:1/120,longitudinalAccel:-8,grip:.8,x:2,z:5});const loaded=Math.abs(s.front)+Math.abs(s.rear);for(let i=0;i<240;i++)stepSuspension(s,{dt:1/120,longitudinalAccel:0,grip:1,x:0,z:0});assert.ok(Math.abs(s.front)+Math.abs(s.rear)<loaded);});
test('zero delta time remains finite and does not jump',()=>{const s=createSuspension();const r=stepSuspension(s,{dt:0,longitudinalAccel:9,grip:.3,x:10,z:-10,wheelieAngle:.4});assert.equal(s.front,0);assert.equal(s.rear,0);assert.ok(Object.values(r).every(Number.isFinite));});
