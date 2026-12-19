// Centralized game-only surface profiles. Grip is a fictional handling parameter.
export const SURFACE_CATALOG={
  asphalt:{id:'asphalt',grip:.98,rollingResistance:.8,roughness:.18,sound:'road'},
  sidewalk:{id:'sidewalk',grip:.84,rollingResistance:1.05,roughness:.32,sound:'concrete'},
  grass:{id:'grass',grip:.58,rollingResistance:1.35,roughness:.55,sound:'grass'},
  wetAsphalt:{id:'wetAsphalt',grip:.72,rollingResistance:.92,roughness:.24,sound:'wet-road'},
};
export function getSurfaceAt(x,z){
  const px=Number(x)||0,pz=Number(z)||0;
  // The surface map follows all three longitudinal avenues and the cross-streets
  // in the central and east districts, not only the original spawn lane.
  const longitudinalRoads=[{x:0,halfWidth:10.2},{x:105,halfWidth:7},{x:145,halfWidth:9}];
  const mainRoad=longitudinalRoads.some(road=>Math.abs(px-road.x)<=road.halfWidth&&pz>=-142&&pz<=138);
  const crossStreet=[-82,-24,42,105].some(level=>Math.abs(pz-level)<=6.9)&&px>=-90&&px<=192;
  if(mainRoad||crossStreet)return SURFACE_CATALOG.asphalt;
  const sidewalks=[12.8,95,115,135,155].some(center=>Math.abs(px-center)<=2.65||Math.abs(px+12.8)<=2.65)&&pz>=-142&&pz<=138;
  if(sidewalks)return SURFACE_CATALOG.sidewalk;
  return SURFACE_CATALOG.grass;
}
export function getSurfaceGripValue(surface,{wetness=0}={}){
  const base=Number(surface?.grip)||.58;
  const wet= Math.max(0,Math.min(1,Number(wetness)||0));
  return Math.max(.25,Math.min(1,base*(1-.27*wet)));
}
export function getSurfaceRollingResistance(surface){return Math.max(.1,Math.min(3,Number(surface?.rollingResistance)||1));}
