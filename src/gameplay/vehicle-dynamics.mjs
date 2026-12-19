// Deterministic lightweight scooter dynamics for a browser game.
// Values are tuned for responsive arcade-simulation handling, not real-vehicle operation.
export function createVehicleDynamics(){return{steer:0,yawRate:0,lateralVelocity:0,roll:0,slipAngle:0};}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const damp=(current,target,response,dt)=>current+(target-current)*(1-Math.exp(-Math.max(0,response)*Math.max(0,dt)));
export function stepVehicleDynamics(state,{dt,speed,steerInput,grip=.9,wheelbase=1.05,steeringResponse=5}){
  const safeDt=clamp(Number(dt)||0,0,.08),v=Number(speed)||0,g=clamp(Number(grip)||0,.25,1);
  state.steer=damp(state.steer,clamp(Number(steerInput)||0,-1,1),steeringResponse,safeDt);
  const speedRatio=clamp(Math.abs(v)/28,0,1);
  // Counter-steering-like response curve: strong low-speed lock, reduced high-speed steering.
  const steerLock=.47-.25*Math.pow(speedRatio,.72);
  const steeringAngle=state.steer*steerLock;
  // Bicycle-model yaw rate with grip and lean feedback; high speed no longer turns like a tank.
  const idealYaw=(v/Math.max(.7,wheelbase))*Math.tan(steeringAngle);
  const lateralDemand=Math.abs(v*idealYaw)/9.81;
  const gripLimit=clamp(g*1.12,.28,1.08);
  const saturation=clamp(gripLimit/Math.max(.05,lateralDemand),.18,1);
  const yawRate=idealYaw*saturation;
  const lateralAcceleration=v*yawRate;
  const rollTarget=clamp(-Math.atan2(lateralAcceleration,9.81),-.48,.48);
  state.roll=damp(state.roll,rollTarget,7.2,safeDt);
  const slipAngle=clamp(Math.atan2(state.lateralVelocity,Math.max(1,Math.abs(v))),-.24,.24);
  // Smooth lateral tyre response; low grip produces drift, high grip recovers quickly.
  const lateralTarget=Math.sin(steeringAngle)*v*(1-g)*.22*(1+Math.abs(state.roll)*.8);
  const lateralRecovery=clamp(4.5*g+1.6,2.4,6.1);
  state.lateralVelocity=damp(state.lateralVelocity,lateralTarget,lateralRecovery,safeDt);
  state.yawRate=yawRate;state.slipAngle=slipAngle;
  return{steer:state.steer,steeringAngle,yawRate,lateralVelocity:state.lateralVelocity,rollTarget:state.roll,slipAngle,lateralAcceleration,gripLimit};
}
