import test from 'node:test';
import assert from 'node:assert/strict';
import {createWheelState,stepWheelState,brakingLoadTransfer} from '../src/gameplay/wheel-feedback.mjs';
test('wheel rotation follows travelled distance and reverses direction',()=>{const s=createWheelState();stepWheelState(s,{dt:.1,speed:3});assert.ok(s.rotation>0);stepWheelState(s,{dt:.1,speed:-3});assert.ok(Math.abs(s.rotation)<1e-8);});
test('tyre slip remains bounded and responds to low grip',()=>{const hi=createWheelState(),lo=createWheelState();let a,b;for(let i=0;i<60;i++){a=stepWheelState(hi,{dt:1/60,speed:12,steering:.5,grip:1});b=stepWheelState(lo,{dt:1/60,speed:12,steering:.5,grip:.25});}assert.ok(Math.abs(b.slip)>=Math.abs(a.slip));assert.ok(Math.abs(b.slip)<=.3);});
test('wheel compression stays in physical game envelope',()=>{const s=createWheelState();for(let i=0;i<300;i++)stepWheelState(s,{dt:1/60,speed:30,steering:.8,load:2});assert.ok(s.compression>=-.012&&s.compression<=.045);});
test('braking transfers load forward and remains bounded',()=>{assert.ok(brakingLoadTransfer({brake:1,speed:30})>brakingLoadTransfer({brake:0,speed:30}));assert.ok(brakingLoadTransfer({brake:99,speed:99})<=.45);});
test('invalid input cannot generate non-finite values',()=>{const s=createWheelState();const r=stepWheelState(s,{dt:Infinity,speed:NaN,grip:0});assert.ok(Object.values(r).every(Number.isFinite));});
