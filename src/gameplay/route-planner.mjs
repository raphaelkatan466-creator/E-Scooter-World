// Lightweight route estimation for the fictional city minimap.
const ROAD_X=[-90,0,105,145,190];
const ROAD_Z=[-330,-262,-190,-142,-82,-24,42,105,138];
const CROSS_Z=[-262,-190,-82,-24,42,105];
const nodes=[];const edges=[];
const key=(x,z)=>x+','+z;
for(const z of ROAD_Z)for(const x of [0,105,145])nodes.push({x,z,id:key(x,z)});
for(const z of CROSS_Z)for(const x of [-90,190])nodes.push({x,z,id:key(x,z)});
function connect(a,b){if(!a||!b)return;const length=Math.hypot(a.x-b.x,a.z-b.z);edges.push({from:a.id,to:b.id,cost:length},{from:b.id,to:a.id,cost:length});}
for(const z of CROSS_Z){for(let i=0;i<ROAD_X.length-1;i++)connect(nodes.find(n=>n.id===key(ROAD_X[i],z)),nodes.find(n=>n.id===key(ROAD_X[i+1],z)));}
for(const x of [0,105,145])for(let i=0;i<ROAD_Z.length-1;i++)connect(nodes.find(n=>n.id===key(x,ROAD_Z[i])),nodes.find(n=>n.id===key(x,ROAD_Z[i+1])));
const graph=new Map(nodes.map(n=>[n.id,[]]));for(const e of edges)graph.get(e.from).push(e);
function nearestNode(point){return nodes.reduce((best,n)=>Math.hypot(n.x-point.x,n.z-point.z)<Math.hypot(best.x-point.x,best.z-point.z)?n:best,nodes[0]);}
export function planCityRoute(start,target){
 if(!start||!target||![start.x,start.z,target.x,target.z].every(Number.isFinite))return null;
 const source=nearestNode(start),goal=nearestNode(target),dist=new Map(nodes.map(n=>[n.id,Infinity])),prev=new Map(),open=new Set(nodes.map(n=>n.id));dist.set(source.id,0);
 while(open.size){let current=null,best=Infinity;for(const id of open){const d=dist.get(id);if(d<best){best=d;current=id;}}if(current===null||best===Infinity)break;open.delete(current);if(current===goal.id)break;
 for(const edge of graph.get(current)){if(!open.has(edge.to))continue;const candidate=best+edge.cost;if(candidate<dist.get(edge.to)){dist.set(edge.to,candidate);prev.set(edge.to,current);}}
 }
 const path=[];let cursor=goal.id;if(cursor!==source.id&&!prev.has(cursor))return null;while(cursor){const n=nodes.find(p=>p.id===cursor);path.unshift({x:n.x,z:n.z});if(cursor===source.id)break;cursor=prev.get(cursor);}
 return[{x:start.x,z:start.z},...path,{x:target.x,z:target.z}];
}
export function routeLength(route){if(!Array.isArray(route)||route.length<2)return 0;let total=0;for(let i=1;i<route.length;i++)total+=Math.hypot(route[i].x-route[i-1].x,route[i].z-route[i-1].z);return total;}
