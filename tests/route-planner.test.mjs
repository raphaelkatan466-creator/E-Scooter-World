import test from 'node:test';
import assert from 'node:assert/strict';
import {planCityRoute,routeLength} from '../src/gameplay/route-planner.mjs';

test('route connects start and destination with road graph waypoints',()=>{const r=planCityRoute({x:4,z:0},{x:145,z:-262});assert.ok(r.length>2);assert.deepEqual(r[0],{x:4,z:0});assert.deepEqual(r.at(-1),{x:145,z:-262});assert.ok(routeLength(r)>Math.hypot(141,-262));});
test('route planner rejects non-finite coordinates',()=>{assert.equal(planCityRoute({x:NaN,z:0},{x:0,z:0}),null);});
test('route length is zero for invalid or short paths',()=>{assert.equal(routeLength(null),0);assert.equal(routeLength([{x:0,z:0}]),0);});
test('same area route remains finite',()=>{const r=planCityRoute({x:0,z:0},{x:8,z:6});assert.ok(routeLength(r)>=0&&Number.isFinite(routeLength(r)));});
