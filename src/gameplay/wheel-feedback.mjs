// Small physical feedback helpers for a scooter simulation.
// These are game-tuned models, not certified real-vehicle engineering data.
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-Math.max(0,k)*clamp(dt,0,.08)));

export function createWheelState(){return{rotation:0,compression:0,slip:0};}
export function stepWheelState(state,{dt,speed,radius=.345,steering=0,grip=1,load=1}={}){
  const safeDt=clamp(Number(dt)||0,0,.08),v=Number(speed)||0,r=clamp(Number(radius)||.345,.12,.8);
  const g=clamp(Number(grip)||0,.2,1),s=clamp(Number(steering)||0,-.8,.8),l=clamp(Number(load)||1,.2,2);
  state.rotation+=v*safeDt/r;
  const slipTarget=clamp(Math.atan2(v*Math.sin(s)*(1-g),Math.max(.5,Math.abs(v))),-.3,.3);
  state.slip=damp(state.slip,slipTarget,3.2+g*3,safeDt);
  const compressionTarget=clamp((l-1)*.025+Math.abs(v)*Math.abs(s)*.0008,-.012,.045);
  state.compression=damp(state.compression,compressionTarget,7,safeDt);
  return{rotation:state.rotation,slip:state.slip,compression:state.compression};
}
export function brakingLoadTransfer({brake=0,speed=0,mass=1,wheelbase=1.05,centreHeight=.55}={}){
  const b=clamp(Number(brake)||0,0,1),v=clamp(Math.abs(Number(speed)||0),0,40);
  const m=clamp(Number(mass)||1,.5,3),wb=clamp(Number(wheelbase)||1.05,.7,2),h=clamp(Number(centreHeight)||.55,.25,1.2);
  return clamp(b*(v/40)*m*h/wb,0,.45);
}
