// E-Scooter World — progression solo locale.
// Les caractéristiques sont des paramètres fictifs d'équilibrage du jeu.
export const SAVE_KEY='esw-profile-v1';
export const PROFILE_VERSION=2;
export const DEFAULT_CONTROLS=Object.freeze({accelerate:'KeyZ',brake:'KeyS',left:'KeyQ',right:'KeyD',wheelie:'Space',eco:'Digit1',normal:'Digit2',sport:'Digit3',charge:'KeyR',pause:'Escape'});
export const CONTROL_ACTIONS=Object.freeze(Object.keys(DEFAULT_CONTROLS));
const VALID_CODES=/^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space|ShiftLeft|ShiftRight|ControlLeft|ControlRight|AltLeft|AltRight|Escape|F([1-9]|1[0-2]))$/;
const FALLBACK_CODES=['KeyW','KeyS','KeyA','KeyD','Escape','KeyQ','KeyE','KeyR','KeyF','KeyG','KeyH'];
export const SCOOTER_CATALOG=Object.freeze([
  Object.freeze({id:'street-x1',name:'Street X1',category:'Urbain polyvalent',description:'Le modèle de départ, simple et équilibré pour découvrir le quartier.',price:0,requiredLevel:1,maxSpeedKmh:45,rangeKm:72,powerW:1000,defaultColor:'#202a31',visualScale:[1,1,1],tuning:Object.freeze({maxForwardSpeed:12.5,maxReverseSpeed:2.2,acceleration:3.25,reverseAcceleration:1.55,serviceBrake:8.6,rollingResistance:.19,aerodynamicDrag:.028,wheelbase:1.48,steeringResponse:6.8,lateralRecovery:7.5,batteryDrainOnThrottle:.0018,batteryDrainAtCoast:.00035})}),
  Object.freeze({id:'city-flow',name:'City Flow',category:'Urbain agile',description:'Une réponse plus vive et une direction légère pour les rues du centre.',price:650,requiredLevel:1,maxSpeedKmh:50,rangeKm:64,powerW:1400,defaultColor:'#d9ddd9',visualScale:[.98,1,.98],tuning:Object.freeze({maxForwardSpeed:13.9,maxReverseSpeed:2.4,acceleration:3.75,reverseAcceleration:1.7,serviceBrake:9.1,rollingResistance:.2,aerodynamicDrag:.03,wheelbase:1.42,steeringResponse:7.3,lateralRecovery:7.7,batteryDrainOnThrottle:.002,batteryDrainAtCoast:.00038})}),
  Object.freeze({id:'urban-comfort',name:'Urban Comfort',category:'Confort longue distance',description:'Un réglage plus doux, pensé pour les longues promenades et la stabilité.',price:1350,requiredLevel:2,maxSpeedKmh:45,rangeKm:95,powerW:1200,defaultColor:'#a9b5b0',visualScale:[1.02,1.015,1.04],tuning:Object.freeze({maxForwardSpeed:12.5,maxReverseSpeed:2,acceleration:2.85,reverseAcceleration:1.35,serviceBrake:8.2,rollingResistance:.17,aerodynamicDrag:.026,wheelbase:1.55,steeringResponse:5.9,lateralRecovery:8.3,batteryDrainOnThrottle:.0015,batteryDrainAtCoast:.0003})}),
  Object.freeze({id:'trail-rover',name:'Trail Rover',category:'Tout-chemin de jeu',description:'Une configuration plus souple pour les chemins aménagés du monde fictif.',price:1900,requiredLevel:3,maxSpeedKmh:48,rangeKm:68,powerW:1800,defaultColor:'#8d3c36',visualScale:[1.04,1.02,1.02],tuning:Object.freeze({maxForwardSpeed:13.3,maxReverseSpeed:2.1,acceleration:3.4,reverseAcceleration:1.5,serviceBrake:9.4,rollingResistance:.22,aerodynamicDrag:.03,wheelbase:1.52,steeringResponse:6.2,lateralRecovery:9.1,batteryDrainOnThrottle:.0021,batteryDrainAtCoast:.00042})})
]);
export const DEFAULT_SPEED_MODE='normal';
export const SPEED_MODES=Object.freeze({eco:Object.freeze({id:'eco',label:'ECO',speedFactor:.82,accelerationFactor:.72,drainFactor:.62}),normal:Object.freeze({id:'normal',label:'NORMAL',speedFactor:1,accelerationFactor:1,drainFactor:1}),sport:Object.freeze({id:'sport',label:'SPORT BOOST',speedFactor:1.92,accelerationFactor:1.22,drainFactor:2.35})});
export function getSpeedMode(id){return SPEED_MODES[id]||SPEED_MODES[DEFAULT_SPEED_MODE];}
export const PART_MAX_LEVEL=3;
export const PART_CATALOG=Object.freeze([Object.freeze({id:'motor',name:'Moteur',description:'Vitesse maximale et accélération',basePrice:400}),Object.freeze({id:'battery',name:'Batterie',description:'Consommation réduite, plus d’autonomie',basePrice:300}),Object.freeze({id:'tyres',name:'Pneus',description:'Meilleure adhérence en virage',basePrice:250}),Object.freeze({id:'brakes',name:'Freins',description:'Freinage plus puissant',basePrice:250})]);
export function partPrice(partId,nextLevel){const part=PART_CATALOG.find(item=>item.id===partId);if(!part)return 0;const level=Math.max(1,Math.min(PART_MAX_LEVEL,Math.floor(Number(nextLevel)||1)));return part.basePrice*level*(level+1)/2;}
const partLevel=(levels,id)=>Math.max(0,Math.min(PART_MAX_LEVEL,Math.floor(Number(levels?.[id])||0)));
export function emptyParts(){return Object.fromEntries(PART_CATALOG.map(part=>[part.id,0]));}
export function getEffectiveTuning(scooter,levels){const t={...scooter.tuning},motor=partLevel(levels,'motor'),drain=1-.12*partLevel(levels,'battery'),tyres=partLevel(levels,'tyres'),brakes=partLevel(levels,'brakes');t.maxForwardSpeed*=1+.06*motor;t.acceleration*=1+.12*motor;t.batteryDrainOnThrottle*=drain;t.batteryDrainAtCoast*=drain;t.lateralRecovery*=1+.1*tyres;t.steeringResponse*=1+.04*tyres;t.serviceBrake*=1+.1*brakes;return t;}
export function getEffectiveStats(scooter,levels){return{maxSpeedKmh:Math.round(scooter.maxSpeedKmh*(1+.06*partLevel(levels,'motor'))),rangeKm:Math.round(scooter.rangeKm/(1-.12*partLevel(levels,'battery')))};}
export const ACHIEVEMENT_CATALOG=Object.freeze([Object.freeze({id:'first-token',title:'Premier éclat',description:'Récupérer votre premier jeton.'}),Object.freeze({id:'token-hunter',title:'Collectionneur',description:'Récupérer 6 jetons urbains.'}),Object.freeze({id:'city-master',title:'Explorateur de la ville',description:'Récupérer tous les jetons urbains.'}),Object.freeze({id:'long-ride',title:'Belle balade',description:'Parcourir 1,5 km au total.'})]);
export const TOKEN_CATALOG=Object.freeze([
  Object.freeze({id:'token-plaza',x:0,z:-118}),Object.freeze({id:'token-station',x:68,z:-82}),Object.freeze({id:'token-garden',x:-68,z:105}),Object.freeze({id:'token-bridge',x:68,z:42}),Object.freeze({id:'token-cafe',x:-68,z:-24}),Object.freeze({id:'token-depot',x:0,z:132}),Object.freeze({id:'token-park',x:42,z:-108}),Object.freeze({id:'token-market',x:-42,z:-108}),Object.freeze({id:'token-boulevard',x:0,z:64}),Object.freeze({id:'token-square',x:0,z:0}),Object.freeze({id:'token-east',x:76,z:105}),Object.freeze({id:'token-west',x:-76,z:42}),Object.freeze({id:'token-east-market',x:135,z:-90}),Object.freeze({id:'token-east-corner',x:160,z:-35}),Object.freeze({id:'token-east-boulevard',x:180,z:55}),Object.freeze({id:'token-east-garden',x:145,z:90}),Object.freeze({id:'token-east-park',x:160,z:150}),Object.freeze({id:'token-east-promenade',x:185,z:165}),
]);
export const MISSION_CATALOG=Object.freeze([
  Object.freeze({id:'north-market',title:'Le marché du Nord',description:'Rejoignez la place du marché et découvrez le nord du quartier.',target:Object.freeze({type:'visit',x:0,z:-108,radius:9}),requiredLevel:1,rewardCredits:260,rewardXp:140,estimatedMinutes:2}),
  Object.freeze({id:'east-crossing',title:'Les ateliers de l’Est',description:'Traversez le quartier et atteignez le carrefour des ateliers.',target:Object.freeze({type:'visit',x:68,z:42,radius:10}),requiredLevel:1,rewardCredits:320,rewardXp:180,estimatedMinutes:3}),
  Object.freeze({id:'west-gardens',title:'Les jardins de l’Ouest',description:'Parcourez les rues jusqu’aux jardins du quartier ouest.',target:Object.freeze({type:'visit',x:-68,z:105,radius:10}),requiredLevel:2,rewardCredits:420,rewardXp:240,estimatedMinutes:4}),
  Object.freeze({id:'neighbourhood-loop',title:'La grande promenade',description:'Parcourez 320 mètres dans le quartier, à votre rythme.',target:Object.freeze({type:'distance',metres:320}),requiredLevel:2,rewardCredits:500,rewardXp:280,estimatedMinutes:5}),
  Object.freeze({id:'waterfront-promenade',title:'Le front de mer',description:'Remontez toute l’avenue vers le nord jusqu’à la promenade du front de mer.',target:Object.freeze({type:'visit',x:0,z:-312,radius:12}),requiredLevel:3,rewardCredits:700,rewardXp:380,estimatedMinutes:5}),Object.freeze({id:'city-token-hunt',title:'La chasse aux jetons',description:'Récupérez cinq jetons lumineux cachés dans les rues et les lieux de la ville.',target:Object.freeze({type:'tokens',count:5}),requiredLevel:1,rewardCredits:650,rewardXp:350,estimatedMinutes:6}),Object.freeze({id:'east-pocket-park',title:'La promenade du parc Est',description:'Rejoignez le nouveau parc de poche et explorez sa promenade arborée.',target:Object.freeze({type:'visit',x:160,z:157,radius:12}),requiredLevel:2,rewardCredits:520,rewardXp:260,estimatedMinutes:4})
]);
export function getScooterById(id){return SCOOTER_CATALOG.find(item=>item.id===id)||SCOOTER_CATALOG[0];}
export function getMissionById(id){return MISSION_CATALOG.find(item=>item.id===id)||null;}
export function levelForXp(xp){return Math.min(30,1+Math.floor(Math.max(0,Math.floor(Number(xp)||0))/300));}
export function normalizeControls(raw){
  const controls={},used=new Set();
  for(let i=0;i<CONTROL_ACTIONS.length;i++){
    const action=CONTROL_ACTIONS[i],candidate=raw&&typeof raw[action]==='string'?raw[action]:'';
    let selected=VALID_CODES.test(candidate)&&!used.has(candidate)?candidate:'';
    // Restore this action's own default before borrowing a generic fallback key.
    const preferred=DEFAULT_CONTROLS[action];
    if(!selected&&!used.has(preferred))selected=preferred;
    if(!selected)selected=FALLBACK_CODES.find(code=>!used.has(code));
    controls[action]=selected;used.add(selected);
  }
  return controls;
}
export function createDefaultProfile(){
  return {version:PROFILE_VERSION,credits:1000,xp:0,level:1,ownedScooters:['street-x1'],activeScooterId:'street-x1',colors:{'street-x1':'#202a31'},parts:{'street-x1':emptyParts()},activeMission:null,completedMissionIds:[],totalDistance:0,collectedTokens:[],achievements:[],raceBestSeconds:0,raceWins:0,dailyChallenge:{date:'',completed:false},settings:{quality:'high',sound:true,vibration:true,controls:{...DEFAULT_CONTROLS}}};
}
const validColor=value=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value);
export function normalizeProfile(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return createDefaultProfile();
  const known=new Set(SCOOTER_CATALOG.map(s=>s.id));
  const owned=Array.isArray(raw.ownedScooters)?[...new Set(raw.ownedScooters.filter(id=>known.has(id)))]:[];
  if(!owned.includes('street-x1'))owned.unshift('street-x1');
  const completed=Array.isArray(raw.completedMissionIds)?[...new Set(raw.completedMissionIds.filter(id=>getMissionById(id)))]:[];
  const colors={};
  if(raw.colors&&typeof raw.colors==='object'&&!Array.isArray(raw.colors))for(const id of owned)if(validColor(raw.colors[id]))colors[id]=raw.colors[id].toLowerCase();
  for(const id of owned)if(!colors[id])colors[id]=getScooterById(id).defaultColor;
  const parts={};for(const id of owned){const source=raw.parts&&typeof raw.parts==='object'&&!Array.isArray(raw.parts)?raw.parts[id]:null;parts[id]={};for(const part of PART_CATALOG)parts[id][part.id]=partLevel(source,part.id);}
  const activeId=owned.includes(raw.activeScooterId)?raw.activeScooterId:'street-x1';
  const missionId=raw.activeMission?.id;
  const activeMission=getMissionById(missionId)&&!completed.includes(missionId)?{id:missionId,distanceProgress:Math.max(0,Math.min(100000,Number(raw.activeMission.distanceProgress)||0))}:null;
  const settings=raw.settings&&typeof raw.settings==='object'?raw.settings:{};
  const xp=Math.max(0,Math.min(9000000,Math.floor(Number(raw.xp)||0)));
  return {version:PROFILE_VERSION,credits:Math.max(0,Math.min(999999999,Math.floor(Number(raw.credits)||0))),xp,level:levelForXp(xp),ownedScooters:owned,activeScooterId:activeId,colors,parts,activeMission,completedMissionIds:completed,totalDistance:Math.max(0,Math.min(100000000,Number(raw.totalDistance)||0)),collectedTokens:Array.isArray(raw.collectedTokens)?[...new Set(raw.collectedTokens.filter(id=>TOKEN_CATALOG.some(token=>token.id===id)))]:[],achievements:Array.isArray(raw.achievements)?[...new Set(raw.achievements.filter(id=>ACHIEVEMENT_CATALOG.some(item=>item.id===id)))]:[],raceBestSeconds:Math.max(0,Math.min(86400,Number(raw.raceBestSeconds)||0)),raceWins:Math.max(0,Math.min(1000000,Math.floor(Number(raw.raceWins)||0))),dailyChallenge:raw.dailyChallenge&&typeof raw.dailyChallenge.date==='string'?{date:raw.dailyChallenge.date.slice(0,10),completed:raw.dailyChallenge.completed===true}:{date:'',completed:false},settings:{quality:['high','medium','low'].includes(settings.quality)?settings.quality:'high',sound:settings.sound!==false,vibration:settings.vibration!==false,controls:normalizeControls(settings.controls)}};
}
export function loadProfile(storage){
  try{const target=storage===undefined?globalThis.localStorage:storage;const raw=target?.getItem?.(SAVE_KEY);return raw?normalizeProfile(JSON.parse(raw)):createDefaultProfile();}
  catch{return createDefaultProfile();}
}
export function saveProfile(profile,storage){
  try{const target=storage===undefined?globalThis.localStorage:storage;if(!target?.setItem)return false;target.setItem(SAVE_KEY,JSON.stringify(normalizeProfile(profile)));return true;}
  catch{return false;}
}
const copyProfile=profile=>normalizeProfile(profile);
export function assignControl(profile,action,code){
  const next=copyProfile(profile);
  if(!CONTROL_ACTIONS.includes(action)||!VALID_CODES.test(String(code||'')))return{ok:false,profile:next,reason:'Touche non valide.'};
  if(CONTROL_ACTIONS.some(name=>name!==action&&next.settings.controls[name]===code))return{ok:false,profile:next,reason:'Cette touche est déjà utilisée pour une autre commande.'};
  next.settings.controls[action]=code;return{ok:true,profile:next,reason:'Commande modifiée.'};
}
export function purchaseScooter(profile,id){
  const next=copyProfile(profile),scooter=SCOOTER_CATALOG.find(item=>item.id===id);
  if(!scooter)return{ok:false,profile:next,reason:'Modèle inconnu.'};
  if(next.ownedScooters.includes(id))return{ok:false,profile:next,reason:'Ce modèle est déjà dans votre garage.'};
  if(next.level<scooter.requiredLevel)return{ok:false,profile:next,reason:'Niveau insuffisant pour ce modèle.'};
  if(next.credits<scooter.price)return{ok:false,profile:next,reason:'Crédits insuffisants.'};
  next.credits-=scooter.price;next.ownedScooters.push(id);next.colors[id]=scooter.defaultColor;
  return{ok:true,profile:next,reason:scooter.name+' ajouté au garage.'};
}
export function selectScooter(profile,id){
  const next=copyProfile(profile);if(!next.ownedScooters.includes(id))return{ok:false,profile:next,reason:'Ce modèle ne vous appartient pas encore.'};
  next.activeScooterId=id;return{ok:true,profile:next,reason:getScooterById(id).name+' sélectionné.'};
}
export function setScooterColor(profile,id,color){
  const next=copyProfile(profile);if(next.ownedScooters.includes(id)&&validColor(color))next.colors[id]=color.toLowerCase();return next;
}
export function startMission(profile,id){
  const next=copyProfile(profile),mission=getMissionById(id);
  if(!mission)return{ok:false,profile:next,reason:'Mission inconnue.'};
  if(next.activeMission)return{ok:false,profile:next,reason:'Terminez ou annulez d’abord votre mission actuelle.'};
  if(next.completedMissionIds.includes(id))return{ok:false,profile:next,reason:'Cette mission est déjà terminée.'};
  if(next.level<mission.requiredLevel)return{ok:false,profile:next,reason:'Atteignez le niveau '+mission.requiredLevel+' pour débloquer cette mission.'};
  if(mission.target.type==='tokens'&&next.collectedTokens.length>=mission.target.count){next.completedMissionIds.push(id);next.credits=Math.min(999999999,next.credits+mission.rewardCredits);next.xp=Math.min(9000000,next.xp+mission.rewardXp);next.level=levelForXp(next.xp);return{ok:true,profile:next,reason:'Mission déjà accomplie : '+mission.title+' · récompenses récupérées !'};}
  next.activeMission={id,distanceProgress:0};return{ok:true,profile:next,reason:'Mission acceptée : '+mission.title+'.'};
}
export function cancelMission(profile){
  const next=copyProfile(profile);if(!next.activeMission)return{ok:false,profile:next,reason:'Aucune mission en cours.'};
  next.activeMission=null;return{ok:true,profile:next,reason:'Mission annulée. Votre progression générale est conservée.'};
}
export function updateMissionProgress(profile,{distanceDelta=0,x=0,z=0}={}){
  const next=copyProfile(profile),delta=Math.max(0,Math.min(20,Number(distanceDelta)||0));
  next.totalDistance=Math.min(100000000,next.totalDistance+delta);
  if(next.totalDistance>=1500&&!next.achievements.includes('long-ride'))next.achievements.push('long-ride');
  if(!next.activeMission)return{profile:next,event:null};
  const mission=getMissionById(next.activeMission.id);
  if(!mission){next.activeMission=null;return{profile:next,event:null};}
  let complete=false;
  if(mission.target.type==='distance'){next.activeMission.distanceProgress=Math.min(mission.target.metres,next.activeMission.distanceProgress+delta);complete=next.activeMission.distanceProgress>=mission.target.metres;}
  else complete=Math.hypot((Number(x)||0)-mission.target.x,(Number(z)||0)-mission.target.z)<=mission.target.radius;
  if(!complete)return{profile:next,event:null};
  next.activeMission=null;next.completedMissionIds.push(mission.id);
  next.credits=Math.min(999999999,next.credits+mission.rewardCredits);next.xp=Math.min(9000000,next.xp+mission.rewardXp);
  const oldLevel=next.level;next.level=levelForXp(next.xp);
  return{profile:next,event:{type:'mission-completed',missionId:mission.id,title:mission.title,rewardCredits:mission.rewardCredits,rewardXp:mission.rewardXp,levelUp:next.level>oldLevel,level:next.level}};
}

export function collectToken(profile,id){
  const next=copyProfile(profile),token=TOKEN_CATALOG.find(item=>item.id===id);
  if(!token)return{ok:false,profile:next,event:null,reason:'Jeton inconnu.'};
  if(next.collectedTokens.includes(id))return{ok:false,profile:next,event:null,reason:'Jeton déjà récupéré.'};
  next.collectedTokens.push(id);
  let missionCompleted=null;
  if(next.activeMission?.id==='city-token-hunt'&&next.collectedTokens.length>=5){const mission=getMissionById('city-token-hunt');next.activeMission=null;next.completedMissionIds.push(mission.id);next.credits=Math.min(999999999,next.credits+mission.rewardCredits);next.xp=Math.min(9000000,next.xp+mission.rewardXp);missionCompleted=mission.title;}
  const newlyUnlocked=[];const award=(badge)=>{if(!next.achievements.includes(badge)){next.achievements.push(badge);newlyUnlocked.push(ACHIEVEMENT_CATALOG.find(item=>item.id===badge));}};
  award('first-token');if(next.collectedTokens.length>=6)award('token-hunter');if(next.collectedTokens.length>=TOKEN_CATALOG.length)award('city-master');
  next.credits=Math.min(999999999,next.credits+75);next.xp=Math.min(9000000,next.xp+35);
  const oldLevel=next.level;next.level=levelForXp(next.xp);
  return{ok:true,profile:next,event:{type:'token-collected',id,rewardCredits:75,rewardXp:35,levelUp:next.level>oldLevel,level:next.level,newlyUnlocked,missionCompleted},reason:'Jeton urbain récupéré : +75 crédits · +35 XP.'};
}
export function getTokenById(id){return TOKEN_CATALOG.find(item=>item.id===id)||null;}

export function completeCityRace(profile,elapsedSeconds){
  const next=copyProfile(profile),time=Math.max(1,Math.min(86400,Number(elapsedSeconds)||86400));
  next.raceWins=Math.min(1000000,next.raceWins+1);const isRecord=next.raceBestSeconds===0||time<next.raceBestSeconds;if(isRecord)next.raceBestSeconds=time;
  const oldLevel=next.level;next.credits=Math.min(999999999,next.credits+900);next.xp=Math.min(9000000,next.xp+500);next.level=levelForXp(next.xp);
  return{profile:next,event:{type:'city-race-completed',time,bestSeconds:next.raceBestSeconds,isRecord,rewardCredits:900,rewardXp:500,levelUp:next.level>oldLevel,level:next.level}};
}

export function purchasePart(profile,scooterId,partId){const next=copyProfile(profile),part=PART_CATALOG.find(item=>item.id===partId);if(!part)return{ok:false,profile:next,reason:'Pièce inconnue.'};if(!next.ownedScooters.includes(scooterId))return{ok:false,profile:next,reason:'Ce modèle ne vous appartient pas encore.'};const level=next.parts[scooterId][partId];if(level>=PART_MAX_LEVEL)return{ok:false,profile:next,reason:'Cette pièce est déjà au niveau maximal.'};const target=level+1,price=partPrice(partId,target);if(next.level<target)return{ok:false,profile:next,reason:'Atteignez le niveau '+target+' pour cette amélioration.'};if(next.credits<price)return{ok:false,profile:next,reason:'Crédits insuffisants.'};next.credits-=price;next.parts[scooterId][partId]=target;return{ok:true,profile:next,reason:part.name+' niveau '+target+' installé.'};}
export function awardWheelie(profile,seconds){const next=copyProfile(profile),time=Math.max(0,Math.min(600,Number(seconds)||0));if(time<1.5)return{profile:next,event:null};const credits=Math.min(400,Math.round(time*14)),xp=Math.min(120,Math.round(time*5)),oldLevel=next.level;next.credits=Math.min(999999999,next.credits+credits);next.xp=Math.min(9000000,next.xp+xp);next.level=levelForXp(next.xp);return{profile:next,event:{type:'wheelie-reward',seconds:time,rewardCredits:credits,rewardXp:xp,levelUp:next.level>oldLevel,level:next.level}};}
