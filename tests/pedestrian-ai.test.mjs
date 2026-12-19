import test from 'node:test';
import assert from 'node:assert/strict';
import {createPedestrianAgent,stepPedestrianAgent} from '../src/gameplay/pedestrian-ai.mjs';

test('pedestrian stroll stays inside its sidewalk route',()=>{const a=createPedestrianAgent({z:0,minZ:-2,maxZ:2,speed:1});for(let i=0;i<1000;i++)stepPedestrianAgent(a,.016);assert.ok(a.z>=-2&&a.z<=2);});
test('pedestrian reverses direction at route ends',()=>{const a=createPedestrianAgent({z:.96,minZ:0,maxZ:1,speed:1,direction:1});stepPedestrianAgent(a,.08);assert.equal(a.z,1);assert.equal(a.direction,-1);stepPedestrianAgent(a,.08);assert.ok(a.z<1);});
test('pedestrian agent remains stationary while paused and tolerates zero dt',()=>{const a=createPedestrianAgent({z:1,minZ:0,maxZ:2});a.paused=true;stepPedestrianAgent(a,.08);stepPedestrianAgent(a,0);assert.equal(a.z,1);});
test('pedestrian motion is bounded for invalid or long frame delta',()=>{const a=createPedestrianAgent({z:0,minZ:-1,maxZ:1});stepPedestrianAgent(a,9);assert.ok(a.z>=-1&&a.z<=1);});
