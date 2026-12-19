// Procedural rider pose blend helpers for a stylized, fully-clothed game rider.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,t)=>a+(b-a)*(t*t*(3-2*t));
export function createRiderPose(){return{lean:0,pitch:0,steer:0,balance:0,compression:0,airborne:0};}
export function stepRiderPose(pose,{dt,speed,steer,roll,longitudinalAccel,wheelieAngle,airborne=0}){
 const d=Math.max(0,Math.min(.08,dt||0)),v=Math.abs(speed||0),ratio=clamp(v/24,0,1);
 const leanTarget=clamp(-roll*.72-steer*ratio*.035,-.34,.34);
 const pitchTarget=clamp(-(longitudinalAccel||0)*.0018+wheelieAngle*.56,-.16,.24);
 const balanceTarget=clamp(wheelieAngle/.42,0,1);
 const airTarget=clamp(airborne,0,1);
 const response=1-Math.exp(-5.4*d);
 pose.lean+= (leanTarget-pose.lean)*response;pose.pitch+=(pitchTarget-pose.pitch)*response;
 pose.steer+=(clamp(steer,-1,1)-pose.steer)*response;pose.balance+=(balanceTarget-pose.balance)*response;
 pose.airborne+=(airTarget-pose.airborne)*response;pose.compression+=(clamp(Math.abs(longitudinalAccel||0)/12,0,1)-pose.compression)*response;
 return pose;
}
export function getRiderPoseOffsets(pose){return{torsoRoll:pose.lean,torsoPitch:pose.pitch,headCounterRoll:-pose.lean*.18,armReach:clamp(pose.steer*.08,-.08,.08),kneeFlex:.04+pose.compression*.08+pose.airborne*.12,balanceShift:pose.balance*.055};}
