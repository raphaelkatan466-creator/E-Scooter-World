// Simple deterministic pedestrian stroll AI for the fictional city sidewalks.
// This is ambient game behaviour, not a model of real pedestrian safety.
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export function createPedestrianAgent({x=0,z=0,minZ=z-8,maxZ=z+8,speed=.5,direction=1}={}){
  const lo=Math.min(minZ,maxZ),hi=Math.max(minZ,maxZ);
  return{x:Number(x)||0,z:clamp(Number(z)||0,lo,hi),minZ:lo,maxZ:hi,speed:clamp(Number(speed)||.5,.1,1.4),direction:direction<0?-1:1,paused:false};
}
export function stepPedestrianAgent(agent,dt){
  const safeDt=clamp(Number(dt)||0,0,.08);
  if(!agent.paused&&safeDt>0){
    agent.z+=agent.direction*agent.speed*safeDt;
    if(agent.z>=agent.maxZ){agent.z=agent.maxZ;agent.direction=-1;}
    if(agent.z<=agent.minZ){agent.z=agent.minZ;agent.direction=1;}
  }
  return agent;
}
