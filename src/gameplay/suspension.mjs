// Fixed-step-friendly spring/damper model for the scooter's front and rear suspension.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
export function createSuspension(){return{front:0,rear:0,frontVelocity:0,rearVelocity:0};}
export function stepSuspension(state,{dt,longitudinalAccel=0,grip=1,x=0,z=0,wheelieAngle=0}){
  const safeDt=clamp(Number(dt)||0,0,.08);
  const accel=Number(longitudinalAccel)||0;
  const g=clamp(Number(grip)||0,.25,1);
  const wheelie=clamp(Number(wheelieAngle)||0,0,.55);
  const brakingLoad=clamp(-accel/9,0,1);
  const accelerationLoad=clamp(accel/5,0,1);
  const ripple=(1-g)*Math.sin((Number(x)||0)*1.7+(Number(z)||0)*2.1)*.008;
  const frontTarget=clamp(brakingLoad*.052-accelerationLoad*.018+ripple-wheelie*.22,-.02,.055);
  const rearTarget=clamp(accelerationLoad*.042-brakingLoad*.012+ripple*.8+wheelie*.035,-.018,.045);
  const omega=2*Math.PI*4.2,damping=2*.88*omega;
  state.frontVelocity+=((frontTarget-state.front)*omega*omega-damping*state.frontVelocity)*safeDt;
  state.rearVelocity+=((rearTarget-state.rear)*omega*omega-damping*state.rearVelocity)*safeDt;
  state.front=clamp(state.front+state.frontVelocity*safeDt,-.025,.06);
  state.rear=clamp(state.rear+state.rearVelocity*safeDt,-.025,.05);
  return{front:state.front,rear:state.rear,frontVelocity:state.frontVelocity,rearVelocity:state.rearVelocity,frontTarget,rearTarget};
}
