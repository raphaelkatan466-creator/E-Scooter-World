import * as THREE from 'three';
import {createVehicleDynamics,stepVehicleDynamics} from './gameplay/vehicle-dynamics.mjs';
import {createRiderPose,stepRiderPose,getRiderPoseOffsets} from './gameplay/ride-animation.mjs';
import {createSuspension,stepSuspension} from './gameplay/suspension.mjs';
import {createPedestrianAgent,stepPedestrianAgent} from './gameplay/pedestrian-ai.mjs';
import {getSurfaceAt,getSurfaceGripValue,getSurfaceRollingResistance} from './gameplay/surface-materials.mjs';
import {planCityRoute,routeLength} from './gameplay/route-planner.mjs';
import {createWheelie,stepWheelie} from './gameplay/wheelie.mjs';
import {SCOOTER_CATALOG,MISSION_CATALOG,TOKEN_CATALOG,ACHIEVEMENT_CATALOG,getEffectiveTuning,getEffectiveStats,PART_CATALOG,PART_MAX_LEVEL,partPrice,purchasePart,awardWheelie,getScooterById,getMissionById,DEFAULT_CONTROLS,CONTROL_ACTIONS,normalizeControls,loadProfile,saveProfile,purchaseScooter,selectScooter,setScooterColor as updateScooterColor,startMission as acceptMission,cancelMission,updateMissionProgress,collectToken,completeCityRace,assignControl} from './gameplay/progression.mjs';

const canvas = document.querySelector('#game-canvas');
const shell = document.querySelector('#game-shell');
const ui = {
  boot: document.querySelector('#boot-screen'), menu: document.querySelector('#main-menu'), garage: document.querySelector('#garage-panel'),
  settings: document.querySelector('#settings-panel'), hud: document.querySelector('#hud'), pause: document.querySelector('#pause-panel'),
  touch: document.querySelector('#touch-controls'), pauseButton: document.querySelector('#pause-button'), lookToggle: document.querySelector('#look-toggle-button'), settingsClose: document.querySelector('#hud-settings-close'), speed: document.querySelector('#speed-value'),
  missions: document.querySelector('#missions-panel'), catalog: document.querySelector('#scooter-catalog'), missionList: document.querySelector('#mission-list'), keybindList: document.querySelector('#keybind-list'),
  speedFill: document.querySelector('#speed-meter-fill'), state: document.querySelector('#drive-state'), battery: document.querySelector('#battery-value'),
  clock: document.querySelector('#clock-label'), district: document.querySelector('#district-label'), minimap: document.querySelector('#minimap'), toast: document.querySelector('#toast'),
};


// Boot safety: if a WebGL/module startup failure happens, never leave the loading overlay spinning forever.
function showStartupError(message){
  const boot=document.querySelector('#boot-screen');
  if(!boot)return;
  boot.classList.remove('done','hidden');
  boot.style.zIndex='10000';
  boot.style.background='rgba(8,14,20,.96)';
  const title=boot.querySelector('.boot-title');
  const progress=boot.querySelector('.boot-progress');
  const text=boot.querySelector('p');
  if(title)title.textContent='E-SCOOTER WORLD · ERREUR';
  if(progress)progress.style.display='none';
  if(text){text.textContent='Le jeu n’a pas pu démarrer : '+String(message).slice(0,240)+' — rechargez la page (F5).';text.style.maxWidth='min(90vw,720px)';text.style.lineHeight='1.6';text.style.color='#ffcfad';}
}
window.addEventListener('error',event=>{
  console.error('E-Scooter World startup error:',event.message,event.filename,event.lineno);
  showStartupError(event.message||'Erreur JavaScript');
});
window.addEventListener('unhandledrejection',event=>{
  console.error('E-Scooter World startup promise error:',event.reason);
  showStartupError(event.reason?.message||event.reason||'Erreur de démarrage');
});
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa6c2c8);
scene.fog = new THREE.Fog(0xa6c2c8, 85, 245);
const camera = new THREE.PerspectiveCamera(63, window.innerWidth / window.innerHeight, 0.1, 500);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const hemi = new THREE.HemisphereLight(0xd9edff, 0x77836e, 1.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffefd7, 3.1);
sun.position.set(-65, 95, -35);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -100; sun.shadow.camera.right = 100;
sun.shadow.camera.top = 100; sun.shadow.camera.bottom = -100;
sun.shadow.normalBias = 0.035;
sun.shadow.bias = -0.00015;
scene.add(sun);
scene.add(sun.target);
const fill = new THREE.DirectionalLight(0xc3e0ff, 0.55);
fill.position.set(65, 35, 40); scene.add(fill);

const mats = {};
function mat(name, color, roughness = 0.8, metalness = 0) {
  if (!mats[name]) mats[name] = new THREE.MeshStandardMaterial({ color, roughness, metalness });
  return mats[name];
}
// Small procedural surface maps give the world material variation without external assets.
function makeSurfaceTexture(kind = 'asphalt', seed = 12) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const palettes = {
    asphalt: ['#30383b', '#485052', '#20282b'],
    concrete: ['#a7a69d', '#c4c0b4', '#858982'],
    grass: ['#687d62', '#82906b', '#536c53'],
  };
  const palette = palettes[kind] || palettes.asphalt;
  ctx.fillStyle = palette[0]; ctx.fillRect(0, 0, 512, 512);
  let value = seed >>> 0;
  const random = () => { value = (value * 1664525 + 1013904223) >>> 0; return value / 4294967296; };
  for (let i = 0; i < 16000; i++) {
    ctx.globalAlpha = 0.08 + random() * 0.16;
    ctx.fillStyle = palette[random() > .5 ? 1 : 2];
    const size = kind === 'asphalt' ? .5 + random() * 2.2 : 1 + random() * 3.2;
    const x = random() * 512, y = random() * 512;
    ctx.fillRect(x, y, size, size);
  }
  ctx.globalAlpha = 1;
  if (kind === 'asphalt') {
    // Fine, irregular repair seams and subtle tyre-wear bands.
    for (let i = 0; i < 7; i++) {
      const x = random() * 512, y = random() * 512;
      ctx.strokeStyle = 'rgba(12,17,18,.24)'; ctx.lineWidth = 1 + random() * 2;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let j = 0; j < 5; j++) ctx.lineTo(x + (random() - .5) * 55, y + (random() - .5) * 38);
      ctx.stroke();
    }
  } else if (kind === 'concrete') {
    ctx.strokeStyle = 'rgba(65,70,66,.16)'; ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 128) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke(); }
    for (let y = 0; y <= 512; y += 128) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke(); }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
  return texture;
}
const asphaltTexture = makeSurfaceTexture('asphalt', 17); asphaltTexture.repeat.set(2, 20);
const concreteTexture = makeSurfaceTexture('concrete', 31); concreteTexture.repeat.set(2, 24);
const grassTexture = makeSurfaceTexture('grass', 49); grassTexture.repeat.set(18, 18);
function makeFacadeTexture(){
  const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');
  ctx.fillStyle='#f8f6ef';ctx.fillRect(0,0,512,512);
  let seed=93;const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296;};
  for(let i=0;i<19000;i++){
    const shade=rnd()>.5?35:115;ctx.fillStyle=`rgba(${shade},${shade},${shade},${.018+rnd()*.025})`;
    const size=.5+rnd()*2.2;ctx.fillRect(rnd()*512,rnd()*512,size,size);
  }
  // Very faint plaster bands; these remain subtle when tinted by the facade paint.
  ctx.fillStyle='rgba(70,75,68,.035)';for(let y=42;y<512;y+=128)ctx.fillRect(0,y,512,1);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,3);t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t;
}
function makeRoofTexture(){
  const c=document.createElement('canvas');c.width=c.height=512;const ctx=c.getContext('2d');
  ctx.fillStyle='#535b59';ctx.fillRect(0,0,512,512);
  for(let y=0;y<512;y+=32){ctx.strokeStyle='rgba(20,27,27,.28)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke();
    for(let x=(y/32%2)*30;x<512;x+=60){ctx.strokeStyle='rgba(210,211,197,.09)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+31);ctx.stroke();}}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);t.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);return t;
}
const facadeTexture=makeFacadeTexture(), roofTexture=makeRoofTexture();
const asphaltMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: asphaltTexture, roughness: 0.92, metalness: 0.015 });
const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: concreteTexture, roughness: 0.96 });
const curbMat = mat('curb', 0xc5c4ba, 0.9);
const roadLineMat = mat('roadline', 0xe7e2cf, 0.8);
const darkRubber = mat('rubber', 0x101416, 0.94);
const metal = mat('metal', 0x9ba6a7, 0.28, 0.82);
const darkMetal = mat('darkMetal', 0x252e32, 0.42, 0.76);
const blackPlastic = mat('plastic', 0x171d20, 0.55, 0.14);
const glass = new THREE.MeshPhysicalMaterial({ color: 0x8db7bd, roughness: 0.18, metalness: 0.12, transparent: true, opacity: 0.68 });
const windowGlass = new THREE.MeshStandardMaterial({ color: 0x9bb7b9, roughness: 0.22, metalness: 0.24, emissive: 0x243b3d, emissiveIntensity: 0.18 });
const leafMats = [mat('leaf1', 0x58785d), mat('leaf2', 0x718666), mat('leaf3', 0x83936c)];
const buildingMats = [0xc5b6a2,0xd1c7b5,0xaab8b2,0xb7afa2,0xd8d0c0,0x939f9e,0xc0ad99].map((c,i)=>mat('facade'+i,c,0.92));
for(const facade of buildingMats){facade.map=facadeTexture;facade.needsUpdate=true;}
const roofMat = mat('roof',0x555d5b,0.9);roofMat.map=roofTexture;roofMat.needsUpdate=true;
const scooterPaint = new THREE.MeshStandardMaterial({ color: 0x202a31, roughness: 0.42, metalness: 0.58 });
const riderJacket = mat('jacket',0x35464d,0.78);
const riderPants = mat('pants',0x252c30,0.83);
const helmetMat = mat('helmet',0xd6ded8,0.25,0.36);
const skinMat = mat('skin',0xc18f6d,0.86);
const whiteLight = new THREE.MeshStandardMaterial({ color: 0xe8f5ed, emissive: 0xc8f3ff, emissiveIntensity: 1.5, roughness: 0.2 });
const redLight = new THREE.MeshStandardMaterial({ color: 0xff3d35, emissive: 0xf21e14, emissiveIntensity: 1.4, roughness: 0.25 });

function mesh(geometry, material, parent, position = [0,0,0], cast = true, receive = true) {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(...position);
  object.castShadow = cast; object.receiveShadow = receive;
  parent.add(object);
  return object;
}
function box(parent, size, position, material, cast = true, receive = true) {
  return mesh(new THREE.BoxGeometry(...size), material, parent, position, cast, receive);
}
function cylinderBetween(parent, a, b, radius, material, radial = 12) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b);
  const direction = new THREE.Vector3().subVectors(end, start);
  const object = mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), radial), material, parent, start.clone().add(end).multiplyScalar(0.5).toArray());
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), direction.normalize());
  return object;
}
function makeLabelTexture(text, background = '#26363a', foreground = '#eaf2e9') {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = background; ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle = foreground; ctx.font = '700 49px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text,256,66);
  const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}

// --- World: a compact, coherent first neighbourhood built from reusable pieces. ---
const collisionCircles = [];
const chargingStations = [];
const groundMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, map: grassTexture, roughness: 1 });
const ground = mesh(new THREE.PlaneGeometry(430,430), groundMaterial, scene, [0,-0.13,0], false, true);
ground.rotation.x = -Math.PI/2;

function road(x,z,width,length,rotation=0) {
  const roadMaterial = asphaltMat.clone();
  roadMaterial.map = asphaltTexture.clone();
  roadMaterial.map.repeat.set(width > length ? 18 : 2, width > length ? 2 : 20);
  const r = mesh(new THREE.PlaneGeometry(width,length), roadMaterial, scene, [x,0,z], false, true);
  r.rotation.x = -Math.PI/2; // The same plane orientation works for both street directions.
  return r;
}
function marking(x,z,w,l,rotation=0,color=roadLineMat) {
  const m = box(scene,[w,0.018,l],[x,0.012,z],color,false,false); m.rotation.y = rotation; return m;
}
function createRoadNetwork() {
  road(0,-2,20,280);
  // Cross streets with clean curb and sidewalk transitions.
  for (const z of [-82,-24,42,105]) {
    road(0,z,180,13,Math.PI/2);
    // Stop-line and dashed lane dividers.
    for (let x=-78;x<82;x+=8) marking(x,z,3.8,0.13);
    for (let side of [-1,1]) {
      box(scene,[180,0.08,0.32],[0,0.04,z+side*6.9],curbMat,false,true);
    }
  }
  // Main road markings.
  for (let z=-133;z<137;z+=9) marking(0,z,0.16,4.2);
  for (let side of [-1,1]) {
    box(scene,[0.25,0.08,280],[side*10.15,0.035,-2],curbMat,false,true);
    const walk = mesh(new THREE.PlaneGeometry(5.2,280), sidewalkMat, scene, [side*12.8,-0.005,-2], false, true); walk.rotation.x=-Math.PI/2;
    for (let z=-130;z<130;z+=12) {
      box(scene,[5.2,0.018,0.08],[side*12.8,0.012,z],mat('pavementJoint',0x888d87,1),false,false);
    }
  }
  // Crosswalks at the central junction.
  for (const z of [-24,42]) {
    for(let i=-4;i<=4;i++) box(scene,[1.15,0.025,5.6],[i*1.65,0.022,z-8.8],roadLineMat,false,false);
    for(let i=-4;i<=4;i++) box(scene,[1.15,0.025,5.6],[i*1.65,0.022,z+8.8],roadLineMat,false,false);
  }
  // Raised crossings at each end of the neighbourhood.
  for (const z of [-82,105]) {
    for (let x=-4;x<=4;x++) box(scene,[1.15,0.025,5.4],[x*1.65,0.025,z],roadLineMat,false,false);
  }
}
createRoadNetwork();

function createBuilding(x,z,width,depth,height,colorIndex,kind='home',seed=0) {
  const group = new THREE.Group(); group.position.set(x,0,z); scene.add(group);
  const face = buildingMats[colorIndex % buildingMats.length];
  box(group,[width,height,depth],[0,height/2,0],face,true,true);
  box(group,[width+0.5,0.4,depth+0.5],[0,height+0.2,0],roofMat,true,true);
  box(group,[width+0.12,0.2,depth+0.12],[0,0.11,0],mat('plinth',0x777d78,0.9),false,true);
  const frontX = -Math.sign(x) * (width/2 + 0.045); // the facade facing the avenue
  // Shopfront or residential windows on the street-facing facade.
  const windowLevels = kind==='shop' ? [1.65] : [1.55,3.45];
  const windowCount = kind==='shop' ? 2 : 2;
  for (const y of windowLevels) {
    for (let i=0;i<windowCount;i++) {
      const zOffset=(i-(windowCount-1)/2)*(depth*0.32);
      box(group,[0.075,kind==='shop'?1.65:1.12,kind==='shop'?depth*0.29:2.05],[frontX,y,zOffset],windowGlass,false,true);
      const frameMat=mat('frame',0xeee7d9,0.8);
      box(group,[0.09,0.065,kind==='shop'?depth*0.30:2.13],[frontX,y+(kind==='shop'?0.85:0.59),zOffset],frameMat,false,false);
      box(group,[0.09,0.065,kind==='shop'?depth*0.30:2.13],[frontX,y-(kind==='shop'?0.85:0.59),zOffset],frameMat,false,false);
      box(group,[0.09,kind==='shop'?1.7:1.16,0.07],[frontX,y,zOffset],frameMat,false,false);
    }
  }
  // Architectural trims, window reveals and facade lighting add depth at street level.
  const trimMat = mat('facadeTrim', 0xe2ddd0, 0.78);
  const shadowMat = mat('facadeShadow', 0x59615d, 0.88);
  for (const edge of [-1, 1]) {
    box(group,[0.16,height-0.35,0.18],[frontX*1.04,height/2,edge*(depth/2-0.12)],trimMat,false,true);
  }
  for (const y of windowLevels) {
    for (let i=0;i<windowCount;i++) {
      const zOffset=(i-(windowCount-1)/2)*(depth*0.32);
      const paneH = kind==='shop' ? 1.65 : 1.12;
      const paneW = kind==='shop' ? depth*0.29 : 2.05;
      box(group,[0.035,paneH+0.12,0.055],[frontX*1.12,y,zOffset-paneW/2],shadowMat,false,false);
      box(group,[0.035,paneH+0.12,0.055],[frontX*1.12,y,zOffset+paneW/2],shadowMat,false,false);
      box(group,[0.035,0.055,paneW+0.12],[frontX*1.12,y-paneH/2,zOffset],trimMat,false,false);
      box(group,[0.035,0.055,paneW+0.12],[frontX*1.12,y+paneH/2,zOffset],trimMat,false,false);
      if(kind!=='shop') box(group,[0.035,0.045,paneW],[frontX*1.16,y,zOffset],trimMat,false,false);
    }
  }
  if(kind==='shop') {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(depth*0.76,0.72),new THREE.MeshStandardMaterial({map:makeLabelTexture(seed%2?'MARKET':'ATELIER'),roughness:0.6}));
    sign.position.set(frontX*1.025,3.15,0); sign.rotation.y=frontX>0?Math.PI/2:-Math.PI/2; group.add(sign);
    // Awning, kept level and aligned with the facade.
    box(group,[0.75,0.15,depth*0.9],[frontX*0.9,2.66,0],mat('awning'+seed,seed%2?0x71877e:0xa45c49,0.85),false,true);
    box(group,[0.08,1.9,0.1],[frontX*1.15,1.2,depth*.43],darkMetal,false,false);
    const shopGlow = new THREE.PointLight(0xffd8a2,.28,7,2); shopGlow.position.set(frontX*1.7,2.1,0); group.add(shopGlow);
    // Window sill and small display plinths give shops a readable street presence.
    box(group,[0.24,.12,depth*.58],[frontX*1.35,.27,0],curbMat,false,true);
    for(const zSign of [-depth*.24,depth*.24]) box(group,[.32,.56,.45],[frontX*1.28,.55,zSign],mat('shopDisplay',0x8f9a91,.55,.08),false,true);
  } else {
    // Narrow, coherent balconies with metal rails and a small recessed entrance.
    for (let i=0;i<2;i++) {
      const dz=(i-.5)*depth*.32;
      box(group,[0.65,0.09,2.35],[frontX*1.08,2.42,dz],curbMat,false,true);
      box(group,[0.055,0.48,2.35],[frontX*1.2,2.68,dz],darkMetal,false,false);
      for(let rail=-1;rail<=1;rail++) cylinderBetween(group,[frontX*1.2,2.46,dz+rail*.72],[frontX*1.2,2.89,dz+rail*.72],.018,metal,7);
      box(group,[0.065,0.42,0.065],[frontX*1.2,2.68,dz-1.08],metal,false,false);
      box(group,[0.065,0.42,0.065],[frontX*1.2,2.68,dz+1.08],metal,false,false);
    }
    box(group,[0.11,2.15,1.0],[frontX,1.1,depth*.34],mat('door',0x5c5144,0.75),false,true);
    box(group,[0.035,0.36,0.055],[frontX*1.14,1.55,depth*.34+.32],metal,false,false);
    const sconce = mesh(new THREE.BoxGeometry(.12,.22,.11),whiteLight,group,[frontX*1.28,2.05,depth*.34+1.05],false,false);
    const sconceGlow = new THREE.PointLight(0xffdca8,.18,4,2); sconceGlow.position.copy(sconce.position); group.add(sconceGlow);
    // A compact outdoor AC unit, placed on the rear roof area.
    box(group,[.72,.46,.5],[width*.26,height+.48,-depth*.2],mat('acUnit',0x8e9690,.72),false,true);
    for(let vent=0;vent<4;vent++) box(group,[.44,.018,.018],[width*.26,height+.4+vent*.075,-depth*.2+.26],darkMetal,false,false);
  }
  // Roof vents and a small parapet create a finished silhouette.
  box(group,[1.0,0.45,1.1],[width*.18,height+.48,depth*.16],mat('roofUnit',0x737b77,0.8),false,true);
  if(height>8) {
    for(const zOff of [-depth/2,depth/2]) box(group,[width,0.45,0.16],[0,height+0.42,zOff],mat('parapet',0xa8aaa2,.9),false,true);
  }
  collisionCircles.push({x,z,r:Math.max(width,depth)*.48});
  return group;
}

// Buildings are deliberately placed outside the pavements, leaving the riding lanes open.
const buildingSpecs = [
  [-25,-108,13,17,9,0,'home'],[25,-108,13,17,12,1,'home'],
  [-25,-57,14,20,12,2,'shop'],[25,-57,14,20,10,3,'shop'],
  [-25,-1,14,20,15,4,'home'],[25,-1,14,20,11,5,'home'],
  [-25,66,14,20,10,6,'shop'],[25,66,14,20,14,1,'home'],
  [-25,119,14,16,12,3,'home'],[25,119,14,16,9,2,'home'],
  [-52,-108,18,19,15,5,'home'],[52,-108,18,19,17,0,'home'],
  [-52,-54,18,19,12,4,'shop'],[52,-54,18,19,14,6,'home'],
  [-52,4,18,19,19,1,'home'],[52,4,18,19,14,2,'shop'],
  [-52,67,18,19,13,3,'home'],[52,67,18,19,18,5,'home'],
  [-52,119,18,19,15,6,'home'],[52,119,18,19,12,0,'home'],
];

buildingSpecs.forEach((s,i)=>createBuilding(...s,i));

// --- East district: an additional connected residential / shopping quarter. ---
// The existing central avenue meets this extension through overlapping junctions;
// roads, sidewalks and buildings are placed from one small, consistent street grid.
function createEastDistrict(){
  road(105,-2,14,260);
  road(145,-2,18,260);
  for(const z of [-82,-24,42,105]){
    road(95,z,16,12); // Short connector closes the 8 m gap between the original avenue and the extension.
    road(145,z,95,12);
    for(let x=112;x<184;x+=8)marking(x,z,3.8,.13);
    for(const side of [-1,1])box(scene,[95,.08,.32],[145,.04,z+side*6.35],curbMat,false,true);
  }
  for(const x of [105,145]){
    for(let z=-130;z<137;z+=9)marking(x,z,.16,4.2);
    for(const side of [-1,1]){
      box(scene,[.25,.08,260],[x+side*7.15,.035,-2],curbMat,false,true);
      const walk=mesh(new THREE.PlaneGeometry(4.2,260),sidewalkMat,scene,[x+side*10,-.005,-2],false,true);
      walk.rotation.x=-Math.PI/2;
    }
  }
  const eastBlocks=[
    [125,-108,14,17,11,1,'home'],[175,-108,16,17,16,3,'home'],
    [125,-57,16,18,12,4,'shop'],[175,-57,16,18,14,2,'shop'],
    [125,-1,16,18,18,0,'home'],[175,-1,16,18,21,5,'home'],
    [125,66,16,18,13,6,'shop'],[175,66,16,18,17,1,'home'],
    [125,119,14,17,12,2,'home'],[175,119,16,17,19,4,'home']
  ];
  eastBlocks.forEach((spec,index)=>createBuilding(...spec,buildingSpecs.length+index));
  // A small green pocket park with a paved path, benches and correctly grounded trees.
  const park=mesh(new THREE.PlaneGeometry(42,34),mat('eastPocketPark',0x617b58,.95),scene,[160,-.025,157],false,true);
  park.rotation.x=-Math.PI/2;
  const path=mesh(new THREE.PlaneGeometry(3.2,30),sidewalkMat,scene,[160,.002,157],false,true);
  path.rotation.x=-Math.PI/2;
  for(const [x,z,s,v] of [[143,145,.9,1],[177,145,1.05,2],[143,169,1,0],[177,169,.92,3],[160,174,.85,1]])createTree(x,z,s,v);
  for(const x of [151,169]){
    box(scene,[3.2,.16,1.05],[x,.38,153],curbMat,false,true);
    box(scene,[3.2,.12,.12],[x,.76,152.5],darkMetal,false,false);
  }
  // Wayfinding marker announces the new district without obstructing the riding lane.
  const sign=box(scene,[.22,2.4,1.6],[115,1.2,3],darkMetal,false,true);
  box(scene,[.08,1.25,1.35],[114.86,2.05,3],mat('eastDistrictSign',0xd4ff64,.5,.1),false,false);
}
createEastDistrict();


function createTree(x,z,scale=1,variant=0) {
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);scene.add(g);
  mesh(new THREE.CylinderGeometry(.16,.24,2.4,8),mat('bark',0x695341,.96),g,[0,1.2,0]);
  const leaf=leafMats[variant%leafMats.length];
  mesh(new THREE.SphereGeometry(1.45,12,10),leaf,g,[0,3.05,0]);
  mesh(new THREE.SphereGeometry(1.05,12,10),leaf,g,[-.65,3.65,.18]);
  mesh(new THREE.SphereGeometry(1.1,12,10),leaf,g,[.62,3.52,-.2]);
  collisionCircles.push({x,z,r:.78*scale});
}
for(const side of [-1,1]) {
  for(let z=-125,i=0;z<130;z+=19,i++) createTree(side*16,z+(i%2?3:0),.9+(i%3)*.13,i);
}

function createLamp(x,z,withLight=true) {
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  cylinderBetween(g,[0,0,0],[0,5.2,0],.075,darkMetal,10);
  cylinderBetween(g,[0,5.15,0],[0,5.15,1.0],.055,darkMetal,10);
  mesh(new THREE.BoxGeometry(.28,.2,.55),whiteLight,g,[0,5.06,.83],false,false);
  if(withLight){const glow=new THREE.PointLight(0xffe6ba,.42,12,2);glow.position.set(0,4.9,.85);g.add(glow);scene.userData.streetLamps ||= [];scene.userData.streetLamps.push(glow);}
}
for(const side of [-1,1]) for(let z=-112;z<120;z+=34) createLamp(side*10.9,z);

function createBench(x,z,rotation=0) {
  const g=new THREE.Group();g.position.set(x,.22,z);g.rotation.y=rotation;scene.add(g);
  box(g,[2.1,.14,.48],[0,.55,0],mat('benchWood',0x806a51,.9));
  box(g,[2.1,.13,.1],[0,.88,-.2],mat('benchWood2',0x806a51,.9));
  for(const xx of [-.78,.78]){box(g,[.12,.55,.12],[xx,.26,0],darkMetal);box(g,[.12,.5,.12],[xx,.68,-.2],darkMetal);}
}
createBench(-14,-37,Math.PI/2);createBench(14,79,-Math.PI/2);

function createCar(x,z,color,rotation=0) {
  const g=new THREE.Group();g.position.set(x,.05,z);g.rotation.y=rotation;scene.add(g);
  const bodymat=mat('car'+color,color,.38,.38);
  box(g,[1.85,.62,3.85],[0,.62,0],bodymat);
  box(g,[1.48,.65,1.95],[0,1.23,-.15],glass,false,true);
  box(g,[1.65,.18,1.2],[0,1.0,1.18],bodymat);
  box(g,[1.65,.16,.9],[0,1.0,-1.47],bodymat);
  for(const sx of [-.96,.96])for(const sz of [-1.25,1.25]){
    const w=mesh(new THREE.CylinderGeometry(.34,.34,.18,16),darkRubber,g,[sx,.38,sz]);w.rotation.z=Math.PI/2;
    const hub=mesh(new THREE.CylinderGeometry(.16,.16,.19,12),metal,g,[sx,.38,sz]);hub.rotation.z=Math.PI/2;
  }
  for(const sx of [-.59,.59]){
    box(g,[.28,.17,.08],[sx,.72,1.94],whiteLight,false,false);
    box(g,[.28,.16,.08],[sx,.72,-1.94],redLight,false,false);
  }
  collisionCircles.push({x,z,r:1.55});
}
createCar(-14,-91,0x9eaaa5,Math.PI/2);createCar(14,91,0x536b77,-Math.PI/2);createCar(-14,17,0xb4a58c,Math.PI/2);

// Small street details: bins, bollards, signs and a bus shelter.
function createBin(x,z) {
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  box(g,[.56,.86,.54],[0,.43,0],mat('bin',0x485a58,.78));
  box(g,[.62,.09,.6],[0,.9,0],darkMetal);
  box(g,[.22,.025,.02],[0,.72,.28],mat('binMark',0xb7c9b8),false,false);
}
createBin(-14,-14);createBin(14,48);
function createSign(x,z,text,rotation=0) {
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotation;scene.add(g);
  cylinderBetween(g,[0,0,0],[0,2.6,0],.045,darkMetal,8);
  const board=mesh(new THREE.PlaneGeometry(1.5,.65),new THREE.MeshStandardMaterial({map:makeLabelTexture(text,'#52645e','#f2f1e7')}),g,[0,2.25,0],false,false);
  board.rotation.y=0;
}
createSign(9.8,-44,'CENTRE');createSign(-9.8,58,'CENTRE',Math.PI);

function createPlanter(x,z,rotation=0){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotation;scene.add(g);
  box(g,[2.1,.38,.8],[0,.2,0],mat('planterStone',0xaaa99e,.93),false,true);
  box(g,[1.84,.12,.58],[0,.42,0],mat('planterSoil',0x4e493e,1),false,false);
  for(let i=0;i<5;i++){
    const shrub=mesh(new THREE.SphereGeometry(.35+(i%2)*.08,10,8),leafMats[i%leafMats.length],g,[-.72+i*.36,.72,Math.sin(i*1.7)*.07]);
    shrub.scale.y=.72;
  }
}
createPlanter(-14,-66);createPlanter(14,24,Math.PI/2);createPlanter(-14,91);
const waterfrontSpecs=[[-25,-162,14,18,11,2,'shop'],[25,-162,14,18,13,4,'shop'],[-52,-162,18,19,14,0,'home'],[52,-162,18,19,16,5,'home'],[-25,-226,14,20,16,1,'shop'],[25,-226,14,20,12,3,'shop'],[-52,-226,18,19,20,6,'home'],[52,-226,18,19,15,2,'home'],[-25,-296,14,16,9,5,'shop'],[25,-296,14,16,10,0,'shop'],[-52,-296,18,19,11,4,'home'],[52,-296,18,19,13,1,'home']];
function createWaterfront(){const turf=mesh(new THREE.PlaneGeometry(430,230),groundMaterial,scene,[0,-.14,-325],false,true);turf.rotation.x=-Math.PI/2;road(0,-236,20,190);for(let z=-147;z>-328;z-=9)marking(0,z,.16,4.2);for(const side of [-1,1]){box(scene,[.25,.08,190],[side*10.15,.035,-236],curbMat,false,true);const walk=mesh(new THREE.PlaneGeometry(5.2,190),sidewalkMat,scene,[side*12.8,-.005,-236],false,true);walk.rotation.x=-Math.PI/2;}for(const z of [-190,-262]){road(0,z,180,13,Math.PI/2);for(let x=-78;x<82;x+=8)marking(x,z,3.8,.13);for(const side of [-1,1])box(scene,[180,.08,.32],[0,.04,z+side*6.9],curbMat,false,true);}waterfrontSpecs.forEach((s,i)=>createBuilding(...s,100+i));for(const side of [-1,1]){for(let z=-146;z>-320;z-=29)createLamp(side*10.9,z,false);for(let z=-150,i=0;z>-318;z-=19,i++)createTree(side*16,z+(i%2?3:0),.9+(i%3)*.13,i);}const deck=mesh(new THREE.PlaneGeometry(176,16),mat('waterfrontDeck',0x9b7b55,.9),scene,[0,.012,-323],false,true);deck.rotation.x=-Math.PI/2;for(let x=-80;x<=80;x+=8)box(scene,[.07,.02,16],[x,.03,-323],mat('waterfrontDeckJoint',0x6f573a,.95),false,false);const sand=mesh(new THREE.PlaneGeometry(430,26),mat('waterfrontSand',0xd7c79d,1),scene,[0,-.05,-344],false,true);sand.rotation.x=-Math.PI/2;const sea=mesh(new THREE.PlaneGeometry(430,130),new THREE.MeshStandardMaterial({color:0x2f7f95,roughness:.18,metalness:.05}),scene,[0,-.25,-422],false,false);sea.rotation.x=-Math.PI/2;box(scene,[6,.06,42],[0,.04,-353],mat('waterfrontPier',0x8a6b49,.9),true,true);for(const x of [-60,-30,30,60]){createBench(x,-317.5,Math.PI);createPlanter(x+8,-317.5);}createSign(9.8,-300,'FRONT DE MER');createSign(-9.8,-218,'FRONT DE MER',Math.PI);}
createWaterfront();

// New explorable landmarks: an illuminated urban plaza and a public game charging hub.
function createChargingHub(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);chargingStations.push({x,z,group:g});
  box(g,[2.8,.22,1.25],[0,.11,0],mat('hubBase',0x65736d,.8),false,true);
  box(g,[1.15,1.9,.62],[0,1.05,0],mat('hubBody',0x35434a,.48,.28),true,true);
  box(g,[.82,.48,.04],[0,1.48,.33],new THREE.MeshStandardMaterial({color:0x233d43,emissive:0x2a8790,emissiveIntensity:.75,roughness:.25}),false,false);
  box(g,[.14,.65,.1],[-.42,.45,.36],mat('hubSocket',0x8fa59b,.5,.3),false,false);
  cylinderBetween(g,[.62,.24,.18],[.62,1.3,.18],.035,metal,8);
  const sign=mesh(new THREE.PlaneGeometry(1.6,.48),new THREE.MeshStandardMaterial({map:makeLabelTexture('CHARGE / CITY','#30454a','#d4ff64'),transparent:true}),g,[0,2.18,.34],false,false);
  const glow=new THREE.PointLight(0x9fe5ba,.45,8,2);glow.position.set(0,1.8,0);g.add(glow);
}
createChargingHub(-70,118);
createChargingHub(185,157); // Public charging point beside the new east pocket park.
function createPlaza(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const base=mesh(new THREE.CircleGeometry(8,32),sidewalkMat,g,[0,.018,0],false,true);base.rotation.x=-Math.PI/2;
  const center=mesh(new THREE.CylinderGeometry(1.45,1.65,.45,20),curbMat,g,[0,.23,0],false,true);
  const water=mesh(new THREE.CylinderGeometry(1.1,1.1,.12,20),new THREE.MeshStandardMaterial({color:0x65a6b0,metalness:.45,roughness:.22,emissive:0x1b5158,emissiveIntensity:.18}),g,[0,.5,0],false,false);
  for(let i=0;i<4;i++){const a=i*Math.PI/2;createPlanter(x+Math.cos(a)*6,z+Math.sin(a)*6,a);}
  for(let i=0;i<4;i++){const a=i*Math.PI/2;mesh(new THREE.SphereGeometry(.14,8,6),whiteLight,g,[Math.cos(a)*2,.65,Math.sin(a)*2],false,false);}
}
createPlaza(70,0);

function createHydrant(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const red=mat('hydrantRed',0xa94e3d,.55,.12);
  mesh(new THREE.CylinderGeometry(.18,.22,.55,12),red,g,[0,.28,0]);
  mesh(new THREE.CylinderGeometry(.12,.12,.22,12),red,g,[0,.66,0]);
  for(const side of [-1,1]) mesh(new THREE.CylinderGeometry(.075,.075,.22,10),red,g,[side*.2,.36,0]).rotation.z=Math.PI/2;
  mesh(new THREE.SphereGeometry(.14,10,8),red,g,[0,.81,0]);
}
createHydrant(-14,7);createHydrant(14,-103);

function createUtilityCabinet(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  box(g,[.72,1.05,.48],[0,.53,0],mat('cabinet',0x66756e,.72,.15));
  box(g,[.76,.08,.51],[0,1.08,0],darkMetal);
  for(let i=0;i<4;i++) box(g,[.42,.018,.018],[0,.74+i*.07,.25],metal,false,false);
}
createUtilityCabinet(14,-7);createUtilityCabinet(-14,105);

function createBikeRack(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  for(let i=0;i<3;i++){
    const hoop=new THREE.Mesh(new THREE.TorusGeometry(.34,.035,8,18,Math.PI),darkMetal);
    hoop.position.set((i-1)*.52,.42,0);hoop.rotation.z=Math.PI;g.add(hoop);
    cylinderBetween(g,[(i-1)*.52-.34,0,0],[(i-1)*.52-.34,.42,0],.035,darkMetal,8);
    cylinderBetween(g,[(i-1)*.52+.34,0,0],[(i-1)*.52+.34,.42,0],.035,darkMetal,8);
  }
}
createBikeRack(14,-37);

// A few pedestrians give the neighbourhood scale and life without crowding the road.
const pedestrians=[];

const cityTokens=[];
const raceRoute=[{x:0,z:42},{x:68,z:42},{x:68,z:105},{x:-68,z:105},{x:-68,z:-24}];
const raceGates=[];
const raceGateMaterial=new THREE.MeshStandardMaterial({color:0x65e5ff,emissive:0x1d8bce,emissiveIntensity:1.2,metalness:.45,roughness:.22});
function createRaceGate(x,z,index){const g=new THREE.Group();g.position.set(x,2.1,z);scene.add(g);const ring=mesh(new THREE.TorusGeometry(1.7,.1,12,32),raceGateMaterial,g,[0,0,0],false,false);const base=mesh(new THREE.TorusGeometry(2.1,.035,8,36),mat('raceGateBase',0x2d8195,.4,.35),g,[0,-1.7,0],false,false);base.rotation.x=Math.PI/2;g.visible=false;g.userData={index,ring};raceGates.push(g);}
raceRoute.forEach((point,index)=>createRaceGate(point.x,point.z,index));

const tokenMaterial=new THREE.MeshStandardMaterial({color:0xd4ff64,emissive:0x9fda32,emissiveIntensity:1.55,metalness:.62,roughness:.22});
function createCityToken(id,x,z){
  const g=new THREE.Group();g.position.set(x,1.35,z);scene.add(g);
  const ring=mesh(new THREE.TorusGeometry(.42,.075,12,28),tokenMaterial,g,[0,0,0],false,false);
  const core=mesh(new THREE.IcosahedronGeometry(.2,1),tokenMaterial,g,[0,0,0],false,false);
  const halo=mesh(new THREE.TorusGeometry(.62,.018,6,36),mat('tokenHalo',0x8eaa57,.4,.25),g,[0,0,0],false,false);
  halo.rotation.x=Math.PI/2;g.userData={id,ring,core,halo,phase:cityTokens.length*.8};cityTokens.push(g);
}
TOKEN_CATALOG.forEach(token=>createCityToken(token.id,token.x,token.z));

function createPedestrian(x,z,rotation=0,shirt=0x536d70,trousers=0x343b3c,phase=0){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotation;scene.add(g);
  const shirtMat=mat('npcShirt'+shirt,shirt,.84),trouserMat=mat('npcTrousers'+trousers,trousers,.9);
  const head=mesh(new THREE.SphereGeometry(.115,14,12),skinMat,g,[0,1.55,-.035]);
  const hair=mesh(new THREE.SphereGeometry(.12,12,9,0,Math.PI*2,0,Math.PI*.52),mat('npcHair'+phase,phase%2?0x342d28:0x5a4638,.96),g,[0,1.59,-.055]);
  capsuleBetween(g,[0,1.31,0],[0,.91,.025],.17,shirtMat);
  box(g,[.29,.075,.22],[0,1.12,-.005],mat('npcBelt',0x343638,.9),false,false);
  const legs=[];const arms=[];
  for(const side of [-1,1]){
    const leg=new THREE.Group();leg.position.set(side*.075,.88,.015);g.add(leg);
    capsuleBetween(leg,[0,0,0],[0,-.43,.035],.065,trouserMat);
    mesh(new THREE.SphereGeometry(.067,10,8),trouserMat,leg,[0,-.43,.035]);
    box(leg,[.13,.075,.24],[0,-.48,.105],blackPlastic);
    legs.push(leg);
    const arm=new THREE.Group();arm.position.set(side*.17,1.29,-.005);g.add(arm);
    capsuleBetween(arm,[0,0,0],[side*.025,-.32,.045],.065,shirtMat);
    capsuleBetween(arm,[side*.025,-.32,.045],[side*.025,-.48,.08],.048,skinMat);
    arms.push(arm);
  }
  const agent=createPedestrianAgent({x,z,minZ:z-13,maxZ:z+13,speed:.48+((phase%3)*.1),direction:phase%2?1:-1});
  g.userData={legs,arms,phase,walkSpeed:.8+((phase%3)*.12),agent};
  pedestrians.push(g);

}
createPedestrian(-13.55,-72,.2,0x687d75,0x303a44,1);
createPedestrian(13.45,34,Math.PI-.15,0x8a5d4a,0x343a3c,2);
createPedestrian(-13.4,87,.3,0x4b617c,0x595b50,3);
createPedestrian(13.3,-4,Math.PI+.2,0x9a9b88,0x3c4745,4);

// Low distant terrain breaks up the skyline beyond the neighbourhood.
const hillMat=mat('hill',0x738a78,.98);
for(let i=0;i<20;i++){
  const a=(i/20)*Math.PI*2;const radius=178+(i%4)*8;const h=13+(i%5)*5;
  const hill=mesh(new THREE.ConeGeometry(18+(i%3)*7,h,7),hillMat,scene,[Math.cos(a)*radius,h/2-2,Math.sin(a)*radius],false,true);
  hill.rotation.y=i*.4;
}

// Distant low-rise skyline: silhouettes create a convincing sense of a larger city beyond the first district.
const distantMats = [0x788b88,0x849491,0x6f817e].map((c,i)=>new THREE.MeshStandardMaterial({color:c,roughness:1,fog:true}));
for(let i=0;i<44;i++){
  const side=i%2===0?-1:1, z=-185+(i*17.3)%370, h=10+(i*7%19), w=7+(i*5%9), d=8+(i*3%8);
  const x=side*(88+(i*11%36));
  const block=box(scene,[w,h,d],[x,h/2-1.7,z],distantMats[i%3],false,true);
  block.material= distantMats[i%3];
  if(i%4===0){
    box(scene,[w+.15,.25,d+.15],[x,h-1.55,z],roofMat,false,true);
    for(let j=0;j<3;j++) box(scene,[.12,1.4,.12],[x-w*.25+j*w*.25,h-2.4,z+d/2+.08],mat('distantWindow',0x9caea8,.6),false,false);
  }
}

// Soft cloud bands keep the sky from looking like a flat background.
const cloudMat = new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.22,roughness:1,depthWrite:false});
for(let i=0;i<10;i++){
  const cloud=new THREE.Group(); cloud.position.set(-145+i*31,72+(i%3)*8,-190+(i%4)*110); scene.add(cloud);
  const width=10+(i%4)*5;
  for(let j=0;j<4;j++){
    const puff=mesh(new THREE.SphereGeometry(1,12,8),cloudMat,cloud,[j*width*.24,Math.sin(j*1.4)*1.5,Math.cos(j*2)*2],false,false);
    puff.scale.set(width*.32,2.6+(j%2),5.5+(j%3));
  }
}

// --- Scooter and rider ---
const scooterRoot = new THREE.Group();
scooterRoot.position.set(0,0,-16);scene.add(scooterRoot);
const scooterBody = new THREE.Group();scooterRoot.add(scooterBody);
const paintParts=[];
function paintMesh(geometry,position,material=scooterPaint,parent=scooterBody) {
  const m=mesh(geometry,material,parent,position); if(material===scooterPaint)paintParts.push(m); return m;
}
const wheelMeshes=[];
function makeWheel(parent,x,y,z,front=false){
  const group=new THREE.Group();group.position.set(x,y,z);parent.add(group);
  const tire=mesh(new THREE.CylinderGeometry(.345,.345,.145,32,1),darkRubber,group,[0,0,0]);tire.rotation.z=Math.PI/2;wheelMeshes.push(group);
  for(const side of [-1,1]){
    const rim=mesh(new THREE.CylinderGeometry(.245,.245,.152,32,1),darkMetal,group,[side*.004,0,0]);rim.rotation.z=Math.PI/2;
    const inner=mesh(new THREE.CylinderGeometry(.185,.185,.157,32,1),metal,group,[side*.006,0,0]);inner.rotation.z=Math.PI/2;
    const hub=mesh(new THREE.CylinderGeometry(.075,.075,.17,20),blackPlastic,group,[side*.01,0,0]);hub.rotation.z=Math.PI/2;
    // Floating ventilated brake rotor: thin metal ring, cooling slots and mounting bolts.
    const disc=mesh(new THREE.CylinderGeometry(.145,.145,.035,40),mat('disc',0x879193,.3,.86),group,[side*.012,0,0]);disc.rotation.z=Math.PI/2;
    const rotorRim=mesh(new THREE.TorusGeometry(.132,.009,7,36),metal,group,[side*.034,0,0]);rotorRim.rotation.y=Math.PI/2;
    const rotorHub=mesh(new THREE.CylinderGeometry(.066,.066,.045,24),darkMetal,group,[side*.036,0,0]);rotorHub.rotation.z=Math.PI/2;
    for(let slot=0;slot<12;slot++){
      const a=slot/12*Math.PI*2;
      const vent=mesh(new THREE.SphereGeometry(.012,6,5),blackPlastic,group,[side*.037,Math.sin(a)*.108,Math.cos(a)*.108],false,false);
      vent.scale.set(.55,1.35,.8);
    }
    for(let bolt=0;bolt<6;bolt++){
      const a=bolt/6*Math.PI*2;
      mesh(new THREE.CylinderGeometry(.012,.012,.05,8),metal,group,[side*.04,Math.sin(a)*.062,Math.cos(a)*.062]).rotation.z=Math.PI/2;
    }
    const rimRing=mesh(new THREE.TorusGeometry(.205,.012,8,32),metal,group,[side*.079,0,0]);rimRing.rotation.y=Math.PI/2;
    for(let hole=0;hole<10;hole++){
      const a=hole/10*Math.PI*2;
      mesh(new THREE.SphereGeometry(.014,7,6),blackPlastic,group,[side*.096,Math.sin(a)*.112,Math.cos(a)*.112],false,false);
    }
    // Realistic open spoke pattern instead of a visually solid generic wheel.
    for(let spoke=0;spoke<12;spoke++){
      const a=spoke/12*Math.PI*2+(side>0?.08:0);
      const inner=new THREE.Vector3(side*.105,Math.sin(a)*.075,Math.cos(a)*.075);
      const outer=new THREE.Vector3(side*.105,Math.sin(a+.18)*.205,Math.cos(a+.18)*.205);
      cylinderBetween(group,inner.toArray(),outer.toArray(),.009,metal,6);
    }
  }
  // A small brake caliper and tyre sidewall ring are visible when inspecting the scooter.
  box(group,[.08,.14,.18],[.13,-.13,.09],mat('brakeCaliper',0x994b3f,.62,.18),true,false);
  const sidewall=mesh(new THREE.TorusGeometry(.245,.007,6,32),mat('rubberSidewall',0x252b2d,.92),group,[.078,0,0],false,false);sidewall.rotation.y=Math.PI/2;
  // Tread-like raised ribs, subtle enough not to look like cartoon grooves.
  for(let i=0;i<24;i++){
    const a=i/24*Math.PI*2;
    const rib=mesh(new THREE.BoxGeometry(.15,.024,.035),mat('tread',0x202729,.94),group,[0,Math.sin(a)*.343,Math.cos(a)*.343],false,false);
    rib.rotation.x=a;
  }
  if(front){
    // Dual telescopic fork tubes with lower casting, dust seals and visible spring caps.
    for(const side of [-1,1]){
      cylinderBetween(group,[side*.075,-.30,0],[side*.075,.42,0],.045,metal,12);
      cylinderBetween(group,[side*.075,-.29,0],[side*.075,.02,0],.058,darkMetal,12);
      const forkSeal=mesh(new THREE.TorusGeometry(.048,.009,7,16),blackPlastic,group,[side*.075,.035,0]);forkSeal.rotation.y=Math.PI/2;
      const springPts=[];
      for(let j=0;j<=28;j++){const t=j/28,a=t*Math.PI*8;springPts.push(new THREE.Vector3(side*.075+Math.cos(a)*.035,-.19+t*.27,Math.sin(a)*.035));}
      const forkSpring=new THREE.CatmullRomCurve3(springPts);
      mesh(new THREE.TubeGeometry(forkSpring,36,.009,6,false),metal,group,[0,0,0]);
    }
  }
  return group;
}
const rearWheel=makeWheel(scooterBody,0,.36,-.9,false);
const frontPivot=new THREE.Group();frontPivot.position.set(0,.36,.91);scooterBody.add(frontPivot);
const frontWheel=makeWheel(frontPivot,0,0,0,true);
// Fixed brake calipers sit on the fork/frame, not on the spinning wheel assembly.
for(const side of [-1,1]){
  const frontCaliper=box(frontPivot,[.085,.19,.16],[side*.115,-.13,.105],mat('frontCaliper',0x9a493b,.62,.22),true,false);
  frontCaliper.rotation.z=-.12;
  box(frontPivot,[.055,.11,.08],[side*.115,-.13,.19],darkMetal,false,false);
  box(scooterBody,[.085,.16,.13],[side*.12,.31,-.82],mat('rearCaliper',0x8e473a,.62,.2),true,false);
}
// Reinforced steering crown and headset bearings add a believable connection from stem to fork.
cylinderBetween(scooterBody,[-.14,.67,.82],[.14,.67,.82],.055,darkMetal,12);
const headsetLower=mesh(new THREE.TorusGeometry(.09,.018,8,24),metal,scooterBody,[0,.69,.81]);headsetLower.rotation.x=Math.PI/2;
const headsetUpper=mesh(new THREE.TorusGeometry(.075,.014,8,24),darkMetal,scooterBody,[0,1.58,.69]);headsetUpper.rotation.x=Math.PI/2;


// Sculpted deck, battery belly, tapered nose/rear and detailed anti-slip platform.
paintMesh(new THREE.BoxGeometry(.39,.15,1.22),[0,.62,-.015]);
paintMesh(new THREE.BoxGeometry(.34,.11,.34),[0,.59,.56],scooterPaint);
paintMesh(new THREE.BoxGeometry(.36,.105,.27),[0,.59,-.67],scooterPaint);
paintMesh(new THREE.BoxGeometry(.31,.17,.72),[0,.49,-.02],darkMetal);
paintMesh(new THREE.BoxGeometry(.34,.025,1.08),[0,.724,-.015],blackPlastic);
for(const x of [-.19,.19]){
  paintMesh(new THREE.BoxGeometry(.035,.075,1.04),[x,.565,-.01],darkMetal);
  paintMesh(new THREE.BoxGeometry(.025,.055,.72),[x*1.04,.64,-.02],metal);
}
paintMesh(new THREE.BoxGeometry(.47,.12,.32),[0,.55,-.91]);
// Front and rear wheel guards follow the tyre curvature with a clean raised arch.
for(const [wheelZ,wheelY,sideName] of [[.91,.36,'front'],[-.9,.36,'rear']]){
  const guardPoints=[];
  for(let j=0;j<=18;j++){const a=Math.PI*.12+(j/18)*Math.PI*.76;guardPoints.push(new THREE.Vector3(0,wheelY+.405*Math.sin(a),wheelZ+.405*Math.cos(a)));}
  const guardCurve=new THREE.CatmullRomCurve3(guardPoints);
  mesh(new THREE.TubeGeometry(guardCurve,36,.045,10,false),scooterPaint,scooterBody,[0,0,0]);
  paintMesh(new THREE.BoxGeometry(.24,.055,.12),[0,wheelY+.36,wheelZ+(sideName==='front'?.29:-.29)],blackPlastic);
}
// Side-mounted battery cover, seam, screws and restrained brand-like accent (original design).
paintMesh(new THREE.BoxGeometry(.285,.11,.54),[0,.505,.02],mat('batteryCover',0x252c30,.72,.28));
for(const z of [-.22,.22])for(const x of [-.145,.145]){
 const screw=mesh(new THREE.CylinderGeometry(.012,.012,.008,8),metal,scooterBody,[x,.505,z]);screw.rotation.z=Math.PI/2;
}
paintMesh(new THREE.BoxGeometry(.018,.035,.43),[.151,.54,.02],mat('sideAccent',0x9be5b9,.4,.32));
const brakeLampMat = redLight.clone();
const rearLamp=mesh(new THREE.BoxGeometry(.19,.11,.08),brakeLampMat,scooterBody,[0,.78,-1.08],false,false);
// Stem and front forks.
cylinderBetween(scooterBody,[0,.58,.82],[0,1.67,.67],.075,darkMetal,16);
cylinderBetween(scooterBody,[0,.64,.82],[0,1.62,.68],.038,metal,12);
for(const x of [-.105,.105])cylinderBetween(frontPivot,[x,-.27,0],[x,.60,-.12],.038,metal,12);
// Handlebar clamp, grips and brake levers.
paintMesh(new THREE.BoxGeometry(.22,.15,.18),[0,1.67,.67],darkMetal);
paintMesh(new THREE.CylinderGeometry(.035,.035,.94,16),[0,1.72,.66],metal).rotation.z=Math.PI/2;
for(const x of [-.51,.51]){
  const grip=paintMesh(new THREE.CylinderGeometry(.052,.058,.23,18),[x,1.72,.66],blackPlastic);grip.rotation.z=Math.PI/2;
  // Fine raised grip ribs and end caps, spaced evenly to read as real rubber texture.
  for(let rib=0;rib<11;rib++){
    const gx=x+(rib-5)*.018;
    const ridge=paintMesh(new THREE.TorusGeometry(.052,.0045,5,18),darkMetal,[gx,1.72,.66]);
    ridge.rotation.y=Math.PI/2;
  }
  paintMesh(new THREE.CylinderGeometry(.061,.061,.025,16),[x+(x>0?.125:-.125),1.72,.66],metal).rotation.z=Math.PI/2;
  // Brake master cylinder, hinged lever blade and cable/line.
  const leverBase=[x*.82,1.75,.65],leverTip=[x*.72,1.61,.91];
  cylinderBetween(scooterBody,leverBase,[x*.78,1.7,.76],.026,darkMetal,10);
  cylinderBetween(scooterBody,[x*.78,1.7,.76],leverTip,.012,metal,7);
  cylinderBetween(scooterBody,[x*.82,1.74,.65],[x*.86,1.52,.55],.009,blackPlastic,6);
}
// Compact rear-view mirrors: raised stalks, rounded housings and reflective glass.
for(const side of [-1,1]){
  const mirrorBase=[side*.47,1.76,.66];
  const mirrorJoint=[side*.61,1.88,.43];
  const mirrorTip=[side*.73,1.98,.22];
  cylinderBetween(scooterBody,mirrorBase,mirrorJoint,.014,darkMetal,8);
  cylinderBetween(scooterBody,mirrorJoint,mirrorTip,.012,metal,8);
  const mirrorHousing=mesh(new THREE.SphereGeometry(.105,18,12),blackPlastic,scooterBody,mirrorTip,false,false);
  mirrorHousing.scale.set(1.25,.78,.34);
  const mirrorGlass=mesh(new THREE.SphereGeometry(.082,18,12),mat('mirrorGlass',0x9cb8c1,.16,.12),scooterBody,[mirrorTip[0],mirrorTip[1],mirrorTip[2]-.026],false,false);
  mirrorGlass.scale.set(1.18,.72,.24);
}
// Cockpit LCD with a live digital speed and battery readout.
paintMesh(new THREE.BoxGeometry(.31,.205,.095),[0,1.825,.64],blackPlastic);
const dashCanvas=document.createElement('canvas');dashCanvas.width=512;dashCanvas.height=256;
const dashCtx=dashCanvas.getContext('2d');
const dashTexture=new THREE.CanvasTexture(dashCanvas);dashTexture.colorSpace=THREE.SRGBColorSpace;
dashTexture.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8);
const screenMat=new THREE.MeshStandardMaterial({map:dashTexture,color:0xffffff,emissive:0x5cae91,emissiveMap:dashTexture,emissiveIntensity:.5,roughness:.18,metalness:.08});
paintMesh(new THREE.PlaneGeometry(.245,.132),[0,1.827,.588],screenMat,scooterBody);
function updateCockpitDisplay(){
  const kmh=Math.round(Math.abs(state.speed)*3.6),battery=Math.round(state.battery);
  dashCtx.clearRect(0,0,512,256);dashCtx.fillStyle='#071a1c';dashCtx.fillRect(0,0,512,256);
  dashCtx.strokeStyle='#4b9d8b';dashCtx.lineWidth=5;dashCtx.strokeRect(8,8,496,240);
  dashCtx.fillStyle='#a7f4d0';dashCtx.font='bold 34px Arial';dashCtx.fillText('E-SCOOTER · '+getSpeedMode().name,28,48);
  dashCtx.fillStyle='#effff8';dashCtx.font='bold 112px Arial';dashCtx.fillText(String(kmh).padStart(2,'0'),26,164);
  dashCtx.fillStyle='#8cdcc0';dashCtx.font='bold 31px Arial';dashCtx.fillText('km/h',330,158);
  dashCtx.fillStyle='#a7f4d0';dashCtx.font='bold 27px Arial';dashCtx.fillText('BAT',30,218);
  dashCtx.fillStyle='#8cdcc0';dashCtx.font='bold 22px Arial';dashCtx.fillText('MAX '+Math.round(getModeSpeedLimit()*3.6)+' KM/H',270,48);
  dashCtx.fillStyle='#294c47';dashCtx.fillRect(100,190,300,36);
  dashCtx.fillStyle=battery<20?'#ff6c54':'#8de6b9';dashCtx.fillRect(104,194,292*(battery/100),28);
  dashCtx.fillStyle='#effff8';dashCtx.font='bold 28px Arial';dashCtx.fillText(battery+'%',420,218);
  dashTexture.needsUpdate=true;
}
// Headlight and front reflector.
paintMesh(new THREE.BoxGeometry(.24,.15,.11),[0,1.47,.73],blackPlastic);
const headlight=mesh(new THREE.BoxGeometry(.18,.09,.025),whiteLight,scooterBody,[0,1.47,.79],false,false);
const headSpot=new THREE.SpotLight(0xe4f6ff,0,24,Math.PI/7,.45,1.4);headSpot.position.set(0,1.48,.82);headSpot.target.position.set(0,.3,13);scooterRoot.add(headSpot,headSpot.target);
// Side reflectors and front fork branding detail.
for(const side of [-1,1]){
  paintMesh(new THREE.BoxGeometry(.045,.09,.13),[side*.225,.62,.48],mat('amber',0xffb75a,.3),scooterBody);
  paintMesh(new THREE.BoxGeometry(.025,.28,.05),[side*.12,.91,.76],metal,scooterBody);
  // Brake cable and a compact side reflector, routed cleanly along the stem.
  cylinderBetween(scooterBody,[side*.09,1.63,.69],[side*.12,1.15,.65],.012,blackPlastic,7);
  paintMesh(new THREE.BoxGeometry(.035,.07,.07),[side*.235,.56,-.63],mat('sideReflector',0xff9d48,.32),scooterBody);
}
// Rear suspension arms, spring coils and a visible brake caliper.
for(const side of [-1,1]){
  cylinderBetween(scooterBody,[side*.17,.43,-.78],[side*.17,.79,-.56],.035,darkMetal,10);
  const springPoints=[];
  for(let i=0;i<=36;i++){
    const t=i/36, angle=t*Math.PI*10;
    springPoints.push(new THREE.Vector3(side*.17+Math.cos(angle)*.052,.45+t*.28,-.77+t*.2+Math.sin(angle)*.052));
  }
  const springCurve=new THREE.CatmullRomCurve3(springPoints);
  mesh(new THREE.TubeGeometry(springCurve,48,.012,6,false),metal,scooterBody,[0,0,0]);
  box(scooterBody,[.045,.16,.12],[side*.105,.43,-.92],redLight,false,false);
}
// Deck fasteners and a patterned anti-slip top plate.
for(let z=-.48;z<=.49;z+=.32) for(const side of [-1,1]){
  const bolt=mesh(new THREE.CylinderGeometry(.018,.018,.012,10),metal,scooterBody,[side*.16,.743,z]); bolt.rotation.x=Math.PI/2;
}
const deckGrip=paintMesh(new THREE.BoxGeometry(.27,.012,.82),[0,.742,.02],mat('deckGrip',0x343b3c,.92));
for(let i=0;i<9;i++) paintMesh(new THREE.BoxGeometry(.23,.008,.012),[0,.751,-.34+i*.09],mat('deckGroove',0x68706e,.95));

// Rider mannequin, intentionally stylised-realistic and fully clothed.
const rider = new THREE.Group();scooterBody.add(rider);
function capsuleBetween(parent,a,b,radius,material){return cylinderBetween(parent,a,b,radius,material,12);}
// Legs bent naturally around the deck.
for(const side of [-1,1]){
  const sx=side*.16;
  capsuleBetween(rider,[sx,.91,-.12],[sx*1.12,.59,.22],.105,riderPants);
  mesh(new THREE.SphereGeometry(.11,12,10),riderPants,rider,[sx*1.12,.59,.22]);
  box(rider,[.19,.105,.33],[sx*1.12,.53,.32],blackPlastic);
}
// Torso angled slightly forward into riding posture.
capsuleBetween(rider,[0,1.04,-.1],[0,1.69,-.27],.24,riderJacket);
mesh(new THREE.SphereGeometry(.25,16,14),riderJacket,rider,[0,1.4,-.19]);
// Collar and neck.
cylinderBetween(rider,[0,1.62,-.25],[0,1.83,-.27],.09,skinMat,12);
// Helmeted head.
mesh(new THREE.SphereGeometry(.205,20,16),skinMat,rider,[0,1.96,-.24]);
const riderHeadSkin=rider.children[rider.children.length-1]; riderHeadSkin.userData.riderHead=true;
mesh(new THREE.SphereGeometry(.24,20,16,0,Math.PI*2,0,Math.PI*.61),helmetMat,rider,[0,2.02,-.25]);
const riderHelmet=rider.children[rider.children.length-1]; riderHelmet.userData.riderHead=true;
const visor=mesh(new THREE.SphereGeometry(.19,16,10,0,Math.PI,0,Math.PI*.38),glass,rider,[0,1.99,-.07],false,false);visor.scale.set(1,.55,.48);
visor.userData.riderHead=true;
// Jacket seams, shoulder panels and helmet trim.
for(const side of [-1,1]){
  capsuleBetween(rider,[side*.19,1.57,-.25],[side*.22,1.34,-.24],.018,metal);
  mesh(new THREE.SphereGeometry(.245,14,10),darkMetal,rider,[side*.13,2.04,-.25]).scale.set(.8,.22,.78);
const helmetSide=rider.children[rider.children.length-1]; helmetSide.userData.riderHead=true;
}
// A subtle reflective strip around the helmet shell.
const helmetBand=mesh(new THREE.TorusGeometry(.218,.012,7,28),metal,rider,[0,2.02,-.25]); helmetBand.rotation.x=Math.PI/2;
helmetBand.userData.riderHead=true;
// Arms reach forward to the grips.
for(const side of [-1,1]){
  const shoulder=[side*.22,1.58,-.26], elbow=[side*.31,1.46,.12], hand=[side*.46,1.72,.65];
  capsuleBetween(rider,shoulder,elbow,.09,riderJacket);
  mesh(new THREE.SphereGeometry(.09,12,10),riderJacket,rider,elbow);
  capsuleBetween(rider,elbow,hand,.075,riderJacket);
  mesh(new THREE.SphereGeometry(.07,12,10),skinMat,rider,hand);
}

let vehicleTuning=getScooterById('street-x1').tuning;
const state={
  mode:'menu',settingsOpenedFromRide:false,speed:0,speedMode:1,heading:0,steer:0,steerAngle:0,yawRate:0,lateralVelocity:0,
  longitudinalAccel:0,roll:0,riderLean:0,riderPitch:0,cameraShake:0,wheelieAngle:0,wheelieBalance:0,wheelieCharge:0,wheelie:createWheelie(),vehicleDynamics:createVehicleDynamics(),riderPose:createRiderPose(),suspension:createSuspension(),traction:1,hopHeight:0,hopVelocity:0,hopInputLast:false,frontSuspension:0,rearSuspension:0,dismountBlend:0,stoppedTimer:0,
  frontSuspensionVelocity:0,rearSuspensionVelocity:0,
  battery:98,gameMinutes:14*60+30,quality:'high',sound:true,vibration:true,
  lookEnabled:true,lookYaw:0,lookPitch:0,lookPointerId:null,lookLastX:0,lookLastY:0,raceActive:false,raceCheckpoint:0,raceElapsed:0,
  keys:{},touch:{},pad:{},lastToast:0,profileSaveTimer:0,waitingForBinding:null,missionsOpenedFromRide:false,
};
let profile=loadProfile();
for(const token of cityTokens)if(profile.collectedTokens.includes(token.userData.id))token.visible=false;
state.quality=profile.settings.quality;state.sound=profile.settings.sound;state.vibration=profile.settings.vibration;
state.controls=normalizeControls(profile.settings.controls);
let keyMap={};
function rebuildKeyMap(){keyMap={};for(const action of ['accelerate','brake','left','right','wheelie'])keyMap[state.controls[action]]=action;for(const [code,action] of [['ArrowUp','accelerate'],['ArrowDown','brake'],['ArrowLeft','left'],['ArrowRight','right']])if(!keyMap[code])keyMap[code]=action;}
function persistProfile(){profile.settings={quality:state.quality,sound:state.sound,vibration:state.vibration,controls:{...state.controls}};saveProfile(profile);}
function formatKey(code){const labels={ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Space:'Espace',Escape:'Échap',ShiftLeft:'Maj gauche',ShiftRight:'Maj droite',ControlLeft:'Ctrl gauche',ControlRight:'Ctrl droite',AltLeft:'Alt gauche',AltRight:'Alt droite'};if(labels[code])return labels[code];return code.startsWith('Key')?code.slice(3):code.startsWith('Digit')?code.slice(5):code;}
const controlNames={accelerate:'Accélérer',brake:'Freiner',left:'Tourner à gauche',right:'Tourner à droite',wheelie:'Lever la roue avant',eco:'Mode ÉCO',normal:'Mode NORMAL',sport:'Mode SPORT BOOST',pause:'Pause'};
function renderKeyBindings(){
  if(!ui.keybindList)return;ui.keybindList.replaceChildren();
  for(const action of CONTROL_ACTIONS){
    const row=document.createElement('div');row.className='keybind-row';
    const label=document.createElement('span');label.textContent=controlNames[action];
    const button=document.createElement('button');button.type='button';button.className='keybind-button';button.dataset.bindAction=action;
    button.textContent=state.waitingForBinding===action?'APPUYEZ SUR UNE TOUCHE':formatKey(state.controls[action]);
    button.setAttribute('aria-label','Modifier : '+controlNames[action]);row.append(label,button);ui.keybindList.append(row);
  }
  ui.keybindList.querySelectorAll('[data-bind-action]').forEach(button=>button.addEventListener('click',()=>{state.waitingForBinding=button.dataset.bindAction;renderKeyBindings();toast('Appuyez sur la nouvelle touche du clavier.');}));
}
function applyActiveScooter(){
  const scooter=getScooterById(profile.activeScooterId);
  vehicleTuning=getEffectiveTuning(scooter,profile.parts?.[scooter.id]);
  state.speedMode=1;setSpeedMode(state.speedMode,false);syncTouchSpeedMode();
  scooterPaint.color.set(profile.colors[scooter.id]||scooter.defaultColor);
  scooterBody.scale.set(...scooter.visualScale);state.battery=98;
  document.querySelectorAll('.swatch').forEach(button=>button.classList.toggle('active',button.dataset.color.toLowerCase()===String(profile.colors[scooter.id]||scooter.defaultColor).toLowerCase()));
  const name=document.querySelector('#hud-scooter-name');if(name)name.textContent=scooter.name;
  const stats=getEffectiveStats(scooter,profile.parts?.[scooter.id]);
  for(const [id,value] of [['garage-speed',stats.maxSpeedKmh+' KM/H'],['garage-range',stats.rangeKm+' KM'],['garage-power',scooter.powerW.toLocaleString('fr-FR')+' W']]){const el=document.getElementById(id);if(el)el.textContent=value;}
  const activeName=document.querySelector('#garage-active-name');if(activeName)activeName.textContent=scooter.name+' · '+scooter.category;
}
function updateProgressionLabels(){
  const credits=profile.credits.toLocaleString('fr-FR');
  for(const id of ['garage-credits','mission-credits','hud-credits']){const el=document.getElementById(id);if(el)el.textContent=credits;}
  for(const id of ['garage-level','mission-level','hud-level']){const el=document.getElementById(id);if(el)el.textContent=String(profile.level);}
  const raceRecord=document.querySelector('#race-record');if(raceRecord)raceRecord.textContent='RECORD : '+(profile.raceBestSeconds?formatRaceTime(profile.raceBestSeconds):'--:--.-')+' · '+profile.raceWins+' VICT.';
  const mission=profile.activeMission?getMissionById(profile.activeMission.id):null;
  const title=document.querySelector('#objective-title'),description=document.querySelector('#objective-description');
  if(title)title.textContent=mission?mission.title:'EXPLOREZ LE QUARTIER';
  if(description)description.textContent=mission?(mission.target.type==='distance'?Math.floor(profile.activeMission.distanceProgress)+' / '+mission.target.metres+' m parcourus':mission.target.type==='tokens'?profile.collectedTokens.length+' / '+mission.target.count+' jetons collectés':'Rejoignez le point indiqué sur votre mission.'):'Acceptez une mission ou découvrez librement la ville.';
  const count=document.querySelector('#garage-vehicle-count');if(count)count.textContent=String(profile.ownedScooters.length);
  const tokenCount=document.querySelector('#hud-token-count');if(tokenCount)tokenCount.textContent=profile.collectedTokens.length+'/'+TOKEN_CATALOG.length;
  const tokenProgress=document.querySelector('#token-progress-value');if(tokenProgress)tokenProgress.textContent=profile.collectedTokens.length+' / '+TOKEN_CATALOG.length+' jetons urbains';
  const tokenFill=document.querySelector('#token-progress-fill');if(tokenFill)tokenFill.style.width=(profile.collectedTokens.length/TOKEN_CATALOG.length*100)+'%';
  const achievementCount=document.querySelector('#achievement-count');if(achievementCount)achievementCount.textContent=profile.achievements.length+'/'+ACHIEVEMENT_CATALOG.length;
  const achievementList=document.querySelector('#achievement-list');if(achievementList){achievementList.replaceChildren();for(const badge of ACHIEVEMENT_CATALOG){const row=document.createElement('div');row.className='achievement-row'+(profile.achievements.includes(badge.id)?' unlocked':'');const icon=document.createElement('span');icon.className='achievement-icon';icon.textContent=profile.achievements.includes(badge.id)?'✦':'◇';const copy=document.createElement('div');const title=document.createElement('b');title.textContent=badge.title;const desc=document.createElement('small');desc.textContent=badge.description;copy.append(title,desc);row.append(icon,copy);achievementList.append(row);}}
  const missionCount=document.querySelector('#garage-mission-count');if(missionCount)missionCount.textContent=String(profile.completedMissionIds.length);
}
function setScooterColor(hex){profile=updateScooterColor(profile,profile.activeScooterId,hex);scooterPaint.color.set(hex);persistProfile();document.querySelectorAll('.swatch').forEach(button=>button.classList.toggle('active',button.dataset.color.toLowerCase()===hex.toLowerCase()));}
function renderGarage(){
  if(!ui.catalog)return;ui.catalog.replaceChildren();
  for(const scooter of SCOOTER_CATALOG){
    const card=document.createElement('article');card.className='catalog-card';if(profile.activeScooterId===scooter.id)card.classList.add('is-selected');
    const heading=document.createElement('div');heading.className='catalog-card-heading';
    const title=document.createElement('h3');title.textContent=scooter.name;const category=document.createElement('span');category.textContent=scooter.category;heading.append(title,category);
    const description=document.createElement('p');description.textContent=scooter.description;
    const stats=document.createElement('div');stats.className='catalog-card-stats';stats.textContent=scooter.maxSpeedKmh+' km/h de jeu · '+scooter.rangeKm+' km de jeu · '+scooter.powerW.toLocaleString('fr-FR')+' W';
    const action=document.createElement('button');action.type='button';action.className='catalog-action';
    const owned=profile.ownedScooters.includes(scooter.id);
    if(owned){action.textContent=profile.activeScooterId===scooter.id?'VÉHICULE ACTIF':'CHOISIR CE MODÈLE';action.disabled=profile.activeScooterId===scooter.id;action.addEventListener('click',()=>{const result=selectScooter(profile,scooter.id);if(!result.ok){toast(result.reason);return;}profile=result.profile;applyActiveScooter();persistProfile();renderGarage();toast(result.reason);});}
    else{action.textContent='ACHETER · '+scooter.price.toLocaleString('fr-FR')+' CR';action.disabled=profile.level<scooter.requiredLevel||profile.credits<scooter.price;action.addEventListener('click',()=>{const result=purchaseScooter(profile,scooter.id);if(!result.ok){toast(result.reason);return;}profile=result.profile;persistProfile();renderGarage();toast(result.reason);});}
    const note=document.createElement('small');note.textContent=owned?'Possédé':'Niveau '+scooter.requiredLevel+' requis';card.append(heading,description,stats,action,note);ui.catalog.append(card);
  }
  renderParts();
  updateProgressionLabels();
}
function renderParts(){const box=document.getElementById('garage-parts');if(!box)return;box.replaceChildren();const scooter=getScooterById(profile.activeScooterId),levels=profile.parts?.[scooter.id]||{};for(const part of PART_CATALOG){const level=levels[part.id]||0,card=document.createElement('article');card.className='catalog-card';const heading=document.createElement('div');heading.className='catalog-card-heading';const title=document.createElement('h3');title.textContent=part.name+' · niveau '+level+'/'+PART_MAX_LEVEL;const sub=document.createElement('span');sub.textContent=part.description;heading.append(title,sub);const action=document.createElement('button');action.type='button';action.className='catalog-action';if(level>=PART_MAX_LEVEL){action.textContent='NIVEAU MAXIMAL';action.disabled=true;}else{const price=partPrice(part.id,level+1);action.textContent='AMÉLIORER · '+price.toLocaleString('fr-FR')+' CR';action.disabled=profile.credits<price||profile.level<level+1;action.addEventListener('click',()=>{const result=purchasePart(profile,scooter.id,part.id);if(!result.ok){toast(result.reason);return;}profile=result.profile;persistProfile();applyActiveScooter();renderGarage();toast(result.reason);});}const note=document.createElement('small');note.textContent=level>=PART_MAX_LEVEL?'Installé':'Niveau joueur '+(level+1)+' requis';card.append(heading,action,note);box.append(card);}}
function renderMissions(){
  updateProgressionLabels();
  if(!ui.missionList)return;ui.missionList.replaceChildren();
  if(profile.activeMission){const cancel=document.createElement('button');cancel.type='button';cancel.className='catalog-action mission-cancel';cancel.textContent='ANNULER LA MISSION EN COURS';cancel.addEventListener('click',()=>{const result=cancelMission(profile);profile=result.profile;persistProfile();renderMissions();toast(result.reason);});ui.missionList.append(cancel);}
  for(const mission of MISSION_CATALOG){
    const card=document.createElement('article');card.className='mission-card';
    const title=document.createElement('h3');title.textContent=mission.title;const description=document.createElement('p');description.textContent=mission.description;
    const reward=document.createElement('div');reward.className='mission-rewards';reward.textContent='+'+mission.rewardCredits+' crédits · +'+mission.rewardXp+' XP · env. '+mission.estimatedMinutes+' min';
    const action=document.createElement('button');action.type='button';action.className='catalog-action';
    if(profile.completedMissionIds.includes(mission.id)){action.textContent='MISSION TERMINÉE';action.disabled=true;}
    else if(profile.activeMission){action.textContent=profile.activeMission.id===mission.id?'MISSION EN COURS':'UNE AUTRE MISSION EST ACTIVE';action.disabled=true;}
    else if(profile.level<mission.requiredLevel){action.textContent='NIVEAU '+mission.requiredLevel+' REQUIS';action.disabled=true;}
    else{action.textContent='ACCEPTER LA MISSION';action.addEventListener('click',()=>{const result=acceptMission(profile,mission.id);if(!result.ok){toast(result.reason);return;}profile=result.profile;persistProfile();renderMissions();updateProgressionLabels();toast(result.reason);});}
    card.append(title,description,reward,action);ui.missionList.append(card);
  }
  updateProgressionLabels();
}
rebuildKeyMap();
try{const legacyColor=localStorage.getItem('esw-scooter-color');if(legacyColor&&/^#[0-9a-f]{6}$/i.test(legacyColor)&&!localStorage.getItem('esw-profile-v1')){profile.colors['street-x1']=legacyColor.toLowerCase();saveProfile(profile);}}catch{}
applyActiveScooter();

// Simple procedural motor tone, only activated after the player starts the ride.
let audioContext=null,engineOsc=null,engineGain=null;
function initAudio(){
  if(audioContext||!state.sound)return;
  try{
    audioContext=new (window.AudioContext||window.webkitAudioContext)();
    engineOsc=audioContext.createOscillator();engineGain=audioContext.createGain();
    const filter=audioContext.createBiquadFilter();filter.type='lowpass';filter.frequency.value=170;
    engineOsc.type='sawtooth';engineOsc.frequency.value=48;engineGain.gain.value=0.0001;
    engineOsc.connect(filter);filter.connect(engineGain);engineGain.connect(audioContext.destination);engineOsc.start();
  }catch(e){console.warn('Audio non disponible',e);}
}
function updateAudio(){if(!audioContext||!engineOsc||!engineGain)return;const v=Math.abs(state.speed);engineOsc.frequency.setTargetAtTime(42+v*5,audioContext.currentTime,.12);engineGain.gain.setTargetAtTime(state.sound&&state.mode==='playing'?.012+v*.0008:.0001,audioContext.currentTime,.16);}

function formatRaceTime(seconds){const minutes=Math.floor(seconds/60),remaining=seconds-minutes*60;return String(minutes).padStart(2,'0')+':'+remaining.toFixed(1).padStart(4,'0');}
function toast(message){ui.toast.textContent=message;ui.toast.classList.remove('hidden');ui.toast.classList.remove('show');void ui.toast.offsetWidth;ui.toast.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>ui.toast.classList.add('hidden'),2400);}
function releaseLookPointer(){
  const pointerId=state.lookPointerId;state.lookPointerId=null;
  if(pointerId!==null&&canvas.hasPointerCapture?.(pointerId))canvas.releasePointerCapture(pointerId);
}
function updateLookToggle(){
  if(!ui.lookToggle)return;
  ui.lookToggle.textContent=state.lookEnabled?'REGARD : ON':'SOURIS LIBRE';
  ui.lookToggle.setAttribute('aria-pressed',String(state.lookEnabled));
  ui.lookToggle.setAttribute('aria-label',state.lookEnabled?'Désactiver le regard à la souris ou au toucher':'Réactiver le regard à la souris ou au toucher');
}
ui.lookToggle?.addEventListener('click',()=>{
  state.lookEnabled=!state.lookEnabled;releaseLookPointer();updateLookToggle();
  toast(state.lookEnabled?'Regard libre activé : faites glisser sur la scène.':'Souris libre : les mouvements ne changent plus la vue.');
});
canvas.addEventListener('pointerdown',event=>{
  if(state.mode!=='playing'||!state.lookEnabled||state.lookPointerId!==null)return;
  if(event.pointerType==='mouse'&&event.button!==0)return;
  state.lookPointerId=event.pointerId;state.lookLastX=event.clientX;state.lookLastY=event.clientY;
  canvas.setPointerCapture?.(event.pointerId);
  if(event.pointerType==='touch')event.preventDefault();
});
canvas.addEventListener('pointermove',event=>{
  if(state.mode!=='playing'||!state.lookEnabled||state.lookPointerId!==event.pointerId)return;
  const deltaX=event.clientX-state.lookLastX,deltaY=event.clientY-state.lookLastY;
  state.lookLastX=event.clientX;state.lookLastY=event.clientY;
  const sensitivity=event.pointerType==='touch' ? 0.0048 : 0.0032;
  state.lookYaw+=deltaX*sensitivity;
  state.lookPitch=THREE.MathUtils.clamp(state.lookPitch-deltaY*sensitivity,-.62,.48);
});
function endLookPointer(event){
  if(state.lookPointerId!==event.pointerId)return;
  state.lookPointerId=null;
  if(canvas.hasPointerCapture?.(event.pointerId))canvas.releasePointerCapture(event.pointerId);
}
canvas.addEventListener('pointerup',endLookPointer);
canvas.addEventListener('pointercancel',endLookPointer);
canvas.addEventListener('lostpointercapture',event=>{if(state.lookPointerId===event.pointerId)state.lookPointerId=null;});
function startRide(){
  state.raceActive=false;raceGates.forEach(g=>g.visible=false);document.querySelector('#race-status').classList.add('hidden');document.querySelector('#race-button').textContent='◷ COURSE';
  state.mode='playing';state.speed=0;state.speedMode=1;state.keys={};state.touch={};state.pad={};state.hopInputLast=false;state.profileSaveTimer=0;state.steerAngle=0;state.yawRate=0;state.wheelieAngle=0;state.wheelieBalance=0;state.wheelieCharge=0;state.wheelie=createWheelie();state.dismountBlend=0;state.stoppedTimer=0;state.exitScooterBlend=0;state.mountScooterBlend=1;state.mountPhase='mounted';state.hopHeight=0;state.hopVelocity=0;state.hopInputLast=false;rider.rotation.set(0,0,0);rider.position.set(0,0,0);
  state.lookYaw=0;state.lookPitch=0;releaseLookPointer();updateLookToggle();
  state.lateralVelocity=0;state.longitudinalAccel=0;state.roll=0;
  state.frontSuspension=0;state.rearSuspension=0;state.frontSuspensionVelocity=0;state.rearSuspensionVelocity=0;state.suspension=createSuspension();
  frontPivot.position.y=.36;rearWheel.position.y=.36;scooterBody.position.set(0,0,0);scooterBody.rotation.set(0,0,0);
  persistProfile();ui.menu.classList.add('hidden');ui.garage.classList.add('hidden');ui.missions.classList.add('hidden');ui.pause.classList.add('hidden');ui.settings.classList.add('hidden');
  ui.hud.classList.remove('hidden');ui.pauseButton.classList.remove('hidden');
  if(matchMedia('(pointer:coarse)').matches)ui.touch.classList.remove('hidden');
  scooterRoot.position.set(0,0,-16);state.heading=0;
  initAudio();if(audioContext?.state==='suspended')audioContext.resume();
  toast(profile.activeMission?'Mission active : '+getMissionById(profile.activeMission.id).title+'.':'Bonne route ! Explorez librement le quartier.');
}
function pauseGame(){if(state.mode!=='playing')return;releaseLookPointer();state.keys={};state.touch={};state.pad={};physicsAccumulator=0;state.mode='paused';ui.pause.classList.remove('hidden');ui.touch.classList.add('hidden');}
function resumeGame(){if(state.mode!=='paused')return;state.keys={};state.touch={};state.pad={};physicsAccumulator=0;state.mode='playing';ui.pause.classList.add('hidden');if(matchMedia('(pointer:coarse)').matches)ui.touch.classList.remove('hidden');}
function showMenu(){
  state.settingsOpenedFromRide=false;ui.settingsClose?.classList.add('hidden');
  persistProfile();releaseLookPointer();state.lookYaw=0;state.lookPitch=0;state.mode='menu';state.speed=0;
  state.keys={};state.touch={};state.pad={};state.raceActive=false;raceGates.forEach(g=>g.visible=false);
  document.querySelector('#race-status').classList.add('hidden');document.querySelector('#race-button').textContent='◷ COURSE';
  ui.pause.classList.add('hidden');ui.hud.classList.add('hidden');ui.pauseButton.classList.add('hidden');ui.touch.classList.add('hidden');
  ui.settings.classList.add('hidden');ui.garage.classList.add('hidden');ui.missions.classList.add('hidden');ui.menu.classList.remove('hidden');
}
document.querySelector('#play-button').addEventListener('click',()=>{ui.garage.classList.add('hidden');ui.missions.classList.add('hidden');startRide();});
document.querySelector('#main-menu').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target===document.querySelector('#main-menu'))startRide();});
document.querySelector('#race-button').addEventListener('click',()=>{if(state.mode!=='playing'){toast('Lancez une balade pour démarrer la course.');return;}if(state.raceActive){state.raceActive=false;raceGates.forEach(g=>g.visible=false);document.querySelector('#race-status').classList.add('hidden');document.querySelector('#race-button').textContent='◷ COURSE';toast('Course annulée.');return;}state.raceActive=true;state.raceCheckpoint=0;state.raceElapsed=0;raceGates.forEach(g=>g.visible=true);document.querySelector('#race-status').classList.remove('hidden');document.querySelector('#race-checkpoint').textContent='CHECKPOINT 1 / '+raceRoute.length;document.querySelector('#race-time').textContent='00:00.0';document.querySelector('#race-button').textContent='ANNULER';toast('Course urbaine lancée ! Suivez les arches bleues.');});
document.querySelector('#garage-ride-button').addEventListener('click',()=>{ui.garage.classList.add('hidden');startRide();});
document.querySelector('#garage-button').addEventListener('click',()=>{renderGarage();ui.missions.classList.add('hidden');ui.garage.classList.remove('hidden');});
document.querySelector('#missions-button').addEventListener('click',()=>{renderMissions();ui.garage.classList.add('hidden');ui.missions.classList.remove('hidden');});
document.querySelector('#hud-missions-button').addEventListener('click',()=>{state.missionsOpenedFromRide=state.mode==='playing';if(state.missionsOpenedFromRide)pauseGame();renderMissions();ui.missions.classList.remove('hidden');});
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{document.getElementById(b.dataset.close).classList.add('hidden');if(b.dataset.close==='missions-panel'&&state.missionsOpenedFromRide){state.missionsOpenedFromRide=false;resumeGame();}else if(b.dataset.close==='garage-panel'&&state.mode==='paused'){ui.pause.classList.remove('hidden');}else if(b.dataset.close==='settings-panel'&&state.settingsOpenedFromRide){state.settingsOpenedFromRide=false;ui.settingsClose?.classList.add('hidden');resumeGame();}}));
document.querySelectorAll('.swatch').forEach(b=>b.addEventListener('click',()=>setScooterColor(b.dataset.color)));
document.querySelector('#pause-button').addEventListener('click',pauseGame);
document.querySelector('#resume-button').addEventListener('click',resumeGame);
document.querySelector('#pause-garage-button').addEventListener('click',()=>{ui.pause.classList.add('hidden');renderGarage();ui.garage.classList.remove('hidden');});
document.querySelector('#quit-button').addEventListener('click',showMenu);
document.querySelector('#settings-button').addEventListener('click',()=>{if(state.mode==='playing'){pauseGame();state.settingsOpenedFromRide=true;}renderKeyBindings();ui.settings.classList.remove('hidden');ui.settingsClose?.classList.toggle('hidden',!state.settingsOpenedFromRide);});
ui.settingsClose?.addEventListener('click',()=>{ui.settings.classList.add('hidden');ui.settingsClose?.classList.add('hidden');if(state.settingsOpenedFromRide){state.settingsOpenedFromRide=false;resumeGame();}});
document.querySelector('#quality-select').addEventListener('change',e=>{setQuality(e.target.value);persistProfile();});
document.querySelector('#sound-toggle').addEventListener('change',e=>{state.sound=e.target.checked;if(!state.sound&&engineGain&&audioContext)engineGain.gain.setTargetAtTime(.0001,audioContext.currentTime,.1);if(state.sound)initAudio();persistProfile();});
document.querySelector('#vibration-toggle').addEventListener('change',e=>{state.vibration=e.target.checked;persistProfile();});
function applyRenderScale(){
  const touchDevice=window.matchMedia('(pointer:coarse)').matches;
  const cap=touchDevice?(state.quality==='high'?1.25:state.quality==='medium'?1:.8):(state.quality==='high'?1.7:state.quality==='medium'?1.25:1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,cap));
  renderer.setSize(window.innerWidth,window.innerHeight);
}
function setQuality(q,announce=true){
  state.quality=['high','medium','low'].includes(q)?q:'medium';
  const low=state.quality==='low',medium=state.quality==='medium';
  renderer.shadowMap.enabled=!low;
  renderer.shadowMap.type=state.quality==='high'?THREE.PCFSoftShadowMap:THREE.BasicShadowMap;
  sun.shadow.mapSize.setScalar(state.quality==='high'?2048:medium?1024:512);
  renderer.toneMappingExposure=state.quality==='high'?1.06:medium?1.02:.98;
  scene.fog.near=low?65:85;scene.fog.far=low?175:medium?210:245;
  applyRenderScale();
  if(announce)toast('Qualité graphique : '+({high:'élevée',medium:'moyenne',low:'économique'}[state.quality]));
}
applyRenderScale();


window.addEventListener('keydown',e=>{
  if(state.waitingForBinding){
    if(e.code==='Escape'){
      state.waitingForBinding=null;renderKeyBindings();toast('Modification des touches annulée.');e.preventDefault();return;
    }
    if(e.repeat){e.preventDefault();return;}
    const binding=state.waitingForBinding;
    const result=assignControl(profile,binding,e.code);
    if(!result.ok){toast(result.reason);e.preventDefault();return;}
    profile=result.profile;state.controls={...profile.settings.controls};rebuildKeyMap();persistProfile();
    state.waitingForBinding=null;renderKeyBindings();toast('Touche enregistrée : '+formatKey(e.code));e.preventDefault();return;
  }
  if(e.target instanceof HTMLElement&&['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
  const action=CONTROL_ACTIONS.find(name=>state.controls[name]===e.code);
  if(action==='pause'){
    if(state.settingsOpenedFromRide&&!ui.settings.classList.contains('hidden')){ui.settings.classList.add('hidden');ui.settingsClose?.classList.add('hidden');state.settingsOpenedFromRide=false;resumeGame();}
    else if(state.mode==='playing')pauseGame();
    else if(state.mode==='paused')resumeGame();
    else if(!ui.garage.classList.contains('hidden'))ui.garage.classList.add('hidden');
    else if(!ui.settings.classList.contains('hidden'))ui.settings.classList.add('hidden');
    else if(!ui.missions.classList.contains('hidden')){ui.missions.classList.add('hidden');if(state.missionsOpenedFromRide){state.missionsOpenedFromRide=false;resumeGame();}}
    e.preventDefault();return;
  }
  if(state.mode==='playing'&&['eco','normal','sport'].includes(action)){setSpeedMode({eco:0,normal:1,sport:2}[action]);e.preventDefault();return;}
  if(action==='charge'&&state.mode==='playing'){rechargeAtStation();e.preventDefault();return;}
  if(action==='wheelie'&&state.mode==='playing'){state.keys.wheelie=true;e.preventDefault();}
  if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&state.mode==='playing'){state.keys.hop=true;e.preventDefault();}
  if(keyMap[e.code]){state.keys[keyMap[e.code]]=true;e.preventDefault();}
});
window.addEventListener('keyup',e=>{if(e.code==='ShiftLeft'||e.code==='ShiftRight')state.keys.hop=false;if(keyMap[e.code])state.keys[keyMap[e.code]]=false;});
window.addEventListener('blur',()=>{
  releaseLookPointer();state.keys={};state.touch={};
  if(state.waitingForBinding){state.waitingForBinding=null;renderKeyBindings();}
  if(state.mode==='playing')pauseGame();
});
document.querySelector('#reset-keybinds').addEventListener('click',()=>{profile.settings.controls={...DEFAULT_CONTROLS};state.controls={...DEFAULT_CONTROLS};rebuildKeyMap();persistProfile();state.waitingForBinding=null;renderKeyBindings();toast('Touches par défaut restaurées.');});

document.querySelector('#touch-pause-button').addEventListener('click',pauseGame);
for(const btn of document.querySelectorAll('[data-control]')){
  const control=btn.dataset.control;
  const down=e=>{e.preventDefault();state.touch[control]=true;btn.setPointerCapture?.(e.pointerId);};
  const up=e=>{e.preventDefault();state.touch[control]=false;};
  btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up);btn.addEventListener('lostpointercapture',up);
}
function updateGamepad(){
  const pads=navigator.getGamepads?.()||[];
  const pad=Array.from(pads).find(item=>item&&item.connected);
  if(!pad){state.pad={};return;}
  const axisX=pad.axes?.[0]||0,axisY=pad.axes?.[1]||0;
  const deadZone=value=>Math.abs(value)<.16?0:Math.sign(value)*(Math.abs(value)-.16)/.84;
  const steer=deadZone(axisX),drive=deadZone(axisY);
  state.pad={
    accelerate:!!(pad.buttons?.[7]?.pressed||pad.buttons?.[0]?.pressed||drive<-.55),
    brake:!!(pad.buttons?.[6]?.pressed||pad.buttons?.[1]?.pressed||drive>.55),
    left:!!(pad.buttons?.[14]?.pressed||steer<-.35),
    right:!!(pad.buttons?.[15]?.pressed||steer>.35),
    wheelie:!!(pad.buttons?.[4]?.pressed||pad.buttons?.[5]?.pressed),
    hop:!!pad.buttons?.[3]?.pressed,
  };
}
function pressed(control){return !!(state.keys[control]||state.touch[control]||state.pad[control]);}
function rechargeAtStation(){
  if(state.mode!=='playing')return;
  const px=scooterRoot.position.x,pz=scooterRoot.position.z;
  let nearest=null,nearestDistance=Infinity;
  for(const station of chargingStations){const distance=Math.hypot(px-station.x,pz-station.z);if(distance<nearestDistance){nearest=station;nearestDistance=distance;}}
  if(!nearest||nearestDistance>6){toast('Approchez-vous d’une borne de recharge.');return;}
  if(Math.abs(state.speed)>.35||pressed('accelerate')||pressed('brake')){toast('Arrêtez la trottinette pour recharger.');return;}
  if(state.battery>=99.5){toast('Batterie déjà pleine.');return;}
  state.battery=100;ui.battery.textContent='100%';updateCockpitDisplay();toast('Recharge terminée · Batterie à 100%.');
}

const SPEED_MODES=[{id:0,name:'ECO',label:'ÉCONOMIE',cap:.82,accel:.72,drain:.62},{id:1,name:'NORMAL',label:'NORMAL',cap:1,accel:1,drain:1},{id:2,name:'SPORT',label:'SPORT BOOST',cap:1.92,accel:1.22,drain:2.35}];
function getSpeedMode(){return SPEED_MODES[state.speedMode]||SPEED_MODES[1];}
function getModeSpeedLimit(){return vehicleTuning.maxForwardSpeed*getSpeedMode().cap;}
function setSpeedMode(mode,announce=true){state.speedMode=THREE.MathUtils.clamp(Number(mode)||0,0,2);const data=getSpeedMode();document.querySelectorAll('[data-speed-mode]').forEach(button=>{button.classList.toggle('active',Number(button.dataset.speedMode)===state.speedMode);button.setAttribute('aria-pressed',String(Number(button.dataset.speedMode)===state.speedMode));});const label=document.querySelector('#speed-mode-label');if(label)label.textContent=data.name+' · MAX '+Math.round(getModeSpeedLimit()*3.6)+' KM/H';if(announce)toast('Mode de vitesse : '+data.label+' · '+Math.round(getModeSpeedLimit()*3.6)+' km/h max');}
document.querySelectorAll('[data-speed-mode]').forEach(button=>button.addEventListener('click',()=>setSpeedMode(button.dataset.speedMode)));
function syncTouchSpeedMode(){const button=document.querySelector('#touch-speed-mode');if(button)button.textContent='MODE VITESSE · '+getSpeedMode().name;}
document.querySelector('#touch-speed-mode')?.addEventListener('click',()=>{setSpeedMode((state.speedMode+1)%3);syncTouchSpeedMode();});
setSpeedMode(state.speedMode,false);
syncTouchSpeedMode();

function getSurfaceGrip(x,z){
  const surface=getSurfaceAt(x,z);
  return getSurfaceGripValue(surface);
}

function updateDriving(dt){
  const rawThrottle=pressed('accelerate'),brake=pressed('brake');
  // Rear LED responds to braking input instead of staying at one static brightness.
  brakeLampMat.emissiveIntensity=brake?3.2:1.15;
  brakeLampMat.color.set(brake?0xff251d:0xff3d35);
  // Re-mount before motor input is accepted; while standing, throttle only starts the mount animation.
  const throttle=rawThrottle&&state.mountPhase==='mounted';
  if(rawThrottle&&state.mountPhase==='standing')state.mountPhase='mounting';
  const wheelieRequest=pressed('wheelie')&&throttle&&!brake,hopRequest=pressed('hop');


  if(hopRequest&&!state.hopInputLast&&Math.abs(state.speed)>1.5&&state.hopHeight<.03)state.hopVelocity=2.15;
  state.hopInputLast=hopRequest;
  state.hopVelocity-=9.81*dt;
  state.hopHeight=Math.max(0,state.hopHeight+state.hopVelocity*dt);
  if(state.hopHeight===0)state.hopVelocity=0;
  const steerInput=(pressed('right')?1:0)-(pressed('left')?1:0);
  const previousSpeed=state.speed;

  // Longitudinal response: a progressive motor curve, rolling resistance and air drag.
  if(brake){
    if(state.speed>0)state.speed=Math.max(0,state.speed-vehicleTuning.serviceBrake*dt);
    else state.speed=Math.max(-vehicleTuning.maxReverseSpeed,state.speed-vehicleTuning.reverseAcceleration*dt);
  }else if(throttle){
    if(state.speed<0)state.speed=Math.min(0,state.speed+vehicleTuning.serviceBrake*dt);
    else{
      const mode=getSpeedMode(),modeLimit=getModeSpeedLimit();
      const ratio=THREE.MathUtils.clamp(state.speed/modeLimit,0,1);
      const motorFactor=1-.48*ratio*ratio;
      state.speed+=vehicleTuning.acceleration*mode.accel*motorFactor*(state.battery>0?1:0)*dt;
    }
  }else{
    const surface=getSurfaceAt(scooterRoot.position.x,scooterRoot.position.z);
    const rolling=vehicleTuning.rollingResistance*(getSurfaceRollingResistance(surface)/.8);
    const aerodynamic=vehicleTuning.aerodynamicDrag*state.speed*Math.abs(state.speed);
    state.speed-=(Math.sign(state.speed)*rolling+aerodynamic)*dt;
    if(Math.abs(state.speed)<.035)state.speed=0;
  }
  state.speed=THREE.MathUtils.clamp(state.speed,-vehicleTuning.maxReverseSpeed,getModeSpeedLimit());
  // Wheelie is a game-only balance mechanic: it lifts the front end gradually at useful speed,
  // and settles naturally when throttle is released, braking begins, or speed drops.
  // Progressive game wheelie: speed, sustained throttle and balance input build lift.
  const wheelieEligible=wheelieRequest&&state.speed>3.2;
  const chargeTarget=wheelieEligible?THREE.MathUtils.clamp((state.speed-3.2)/7,0,1):0;
  state.wheelieCharge=THREE.MathUtils.damp(state.wheelieCharge,chargeTarget,wheelieEligible?1.35:2.6,dt);
  const accelAssist=THREE.MathUtils.clamp(state.longitudinalAccel/vehicleTuning.acceleration,0,1);
  const riderBalance=pressed('left')?-0.12:pressed('right')?0.12:0;
  state.wheelie=stepWheelie(state.wheelie,{dt,speed:state.speed,request:pressed('wheelie')&&!brake,throttle,brake});const wheelieEvent=state.wheelie.event;if(wheelieEvent){if(wheelieEvent.type==='fail'){state.speed*=.82;state.cameraShake=.018;toast('Perte d’équilibre ! Relâchez les gaz plus tôt.');}else{const reward=awardWheelie(profile,wheelieEvent.time);if(reward.event){profile=reward.profile;persistProfile();updateProgressionLabels();toast('Wheelie '+wheelieEvent.time.toFixed(1)+' s · +'+reward.event.rewardCredits+' CR · +'+reward.event.rewardXp+' XP');}}}const wheelieTarget=state.wheelie.angle;
  const wheelieStability=state.wheelie.active?1.9+state.wheelie.time*.1:4.4;
  state.wheelieAngle=THREE.MathUtils.damp(state.wheelieAngle,wheelieTarget,wheelieTarget>state.wheelieAngle?wheelieStability:4.8,dt);
  state.wheelieBalance=THREE.MathUtils.damp(state.wheelieBalance,state.wheelie.active?THREE.MathUtils.clamp(.12+state.wheelie.offset*.34,0,.46):0,2.7,dt);
  state.traction=THREE.MathUtils.damp(state.traction,getSurfaceGrip(scooterRoot.position.x,scooterRoot.position.z),4,dt);
  state.longitudinalAccel=(state.speed-previousSpeed)/Math.max(dt,.0001);

  // Speed-aware steering, grip saturation, controlled tyre slip and chassis lean.
  // This module models a coherent bicycle-style turn response instead of a fixed tank-like yaw.
  const grip=getSurfaceGrip(scooterRoot.position.x,scooterRoot.position.z);
  const dynamics=stepVehicleDynamics(state.vehicleDynamics,{dt,speed:state.speed,steerInput,grip,wheelbase:vehicleTuning.wheelbase,steeringResponse:vehicleTuning.steeringResponse});
  state.steer=dynamics.steer;state.steerAngle=dynamics.steeringAngle;
  state.yawRate=dynamics.yawRate;state.lateralVelocity=dynamics.lateralVelocity;
  const speedRatio=THREE.MathUtils.clamp(Math.abs(state.speed)/vehicleTuning.maxForwardSpeed,0,1);
  state.heading+=state.yawRate*dt;

  const forwardX=Math.sin(state.heading),forwardZ=Math.cos(state.heading);
  const rightX=Math.cos(state.heading),rightZ=-Math.sin(state.heading);
  const oldX=scooterRoot.position.x,oldZ=scooterRoot.position.z;
  scooterRoot.position.x+=(forwardX*state.speed+rightX*state.lateralVelocity)*dt;
  scooterRoot.position.z+=(forwardZ*state.speed+rightZ*state.lateralVelocity)*dt;
  scooterRoot.position.x=THREE.MathUtils.clamp(scooterRoot.position.x,-88,88);
  scooterRoot.position.z=THREE.MathUtils.clamp(scooterRoot.position.z,-330,133);

  // Resolve static obstacle overlaps and remove most of the impact energy.
  let collided=false;
  for(const obstacle of collisionCircles){
    const dx=scooterRoot.position.x-obstacle.x,dz=scooterRoot.position.z-obstacle.z;
    const distance=Math.hypot(dx,dz),minimumDistance=obstacle.r+.56;
    if(distance<minimumDistance){
      const inverseDistance=distance>.0001?1/distance:1;
      scooterRoot.position.x=obstacle.x+dx*inverseDistance*minimumDistance;
      scooterRoot.position.z=obstacle.z+dz*inverseDistance*minimumDistance;
      state.speed*=.22;state.lateralVelocity*=.12;collided=true;
    }
  }
  // Gentle game collision with moving pedestrians: push the scooter away and reduce speed.
  for(const npc of pedestrians){
    const dx=scooterRoot.position.x-npc.position.x,dz=scooterRoot.position.z-npc.position.z;
    const distance=Math.hypot(dx,dz),minimumDistance=.88;
    if(distance<minimumDistance){
      const inverseDistance=distance>.0001?1/distance:1;
      scooterRoot.position.x=npc.position.x+dx*inverseDistance*minimumDistance;
      scooterRoot.position.z=npc.position.z+dz*inverseDistance*minimumDistance;
      state.speed*=.3;state.lateralVelocity*=.15;collided=true;
    }
  }
  if(collided&&performance.now()-(state.lastCollisionToast||0)>1800){
    toast('Obstacle : ralentissez et contournez-le.');
    state.lastCollisionToast=performance.now();
  }
  // Prevent a collision response from leaving the scooter outside the playable district.
  scooterRoot.position.x=THREE.MathUtils.clamp(scooterRoot.position.x,-88,88);
  scooterRoot.position.z=THREE.MathUtils.clamp(scooterRoot.position.z,-330,133);
  scooterRoot.rotation.y=state.heading;

  // Collectible exploration loop: tokens are visible map objectives and persist in the solo profile.
  for(const token of cityTokens){if(!token.visible)continue;if(Math.hypot(scooterRoot.position.x-token.position.x,scooterRoot.position.z-token.position.z)<2.35){const result=collectToken(profile,token.userData.id);if(result.ok){profile=result.profile;token.visible=false;persistProfile();updateProgressionLabels();renderMissions();const badge=result.event.newlyUnlocked?.[0];toast(result.reason+(result.event.missionCompleted?' · Mission terminée : '+result.event.missionCompleted+' · bonus obtenu !':'')+(badge?' · Badge débloqué : '+badge.title:''));}}}
  // Checkpoint time-trial: ride a complete route around the district, then return to the start.
  if(state.raceActive){
    const gate=raceRoute[state.raceCheckpoint];
    if(gate&&Math.hypot(scooterRoot.position.x-gate.x,scooterRoot.position.z-gate.z)<5.2){
      state.raceCheckpoint++;
      if(state.raceCheckpoint<raceRoute.length){document.querySelector('#race-checkpoint').textContent='CHECKPOINT '+(state.raceCheckpoint+1)+' / '+raceRoute.length;toast('Checkpoint '+state.raceCheckpoint+' validé !');}
      else document.querySelector('#race-checkpoint').textContent='RETOUR AU DÉPART';
    }
    if(state.raceCheckpoint>=raceRoute.length&&Math.hypot(scooterRoot.position.x,scooterRoot.position.z+16)<6){
      const result=completeCityRace(profile,state.raceElapsed);profile=result.profile;persistProfile();state.raceActive=false;raceGates.forEach(g=>g.visible=false);document.querySelector('#race-status').classList.add('hidden');document.querySelector('#race-button').textContent='◷ COURSE';updateProgressionLabels();renderMissions();toast('Course terminée en '+formatRaceTime(result.event.time)+' · +900 crédits · +500 XP'+(result.event.isRecord?' · NOUVEAU RECORD !':''));
    }
  }
  // Solo progress is based on actual displacement after bounds and collisions.
  const riddenDistance=Math.hypot(scooterRoot.position.x-oldX,scooterRoot.position.z-oldZ);
  if(riddenDistance>0){
    const progress=updateMissionProgress(profile,{distanceDelta:riddenDistance,x:scooterRoot.position.x,z:scooterRoot.position.z});
    profile=progress.profile;state.profileSaveTimer+=dt;
    if(progress.event){persistProfile();renderMissions();toast('Mission terminée : +'+progress.event.rewardCredits+' crédits et +'+progress.event.rewardXp+' XP'+(progress.event.levelUp?' · Niveau '+progress.event.level+' !':''));}
    else if(state.profileSaveTimer>=1){state.profileSaveTimer=0;saveProfile(profile);updateProgressionLabels();}
  }

  // Reusable, tested spring-damper suspension: load transfer, road ripple and wheelie posture.
  const suspension=stepSuspension(state.suspension,{dt,longitudinalAccel:state.longitudinalAccel,grip,x:scooterRoot.position.x,z:scooterRoot.position.z,wheelieAngle:state.wheelieAngle});
  state.frontSuspension=suspension.front;
  state.rearSuspension=suspension.rear;
  state.frontSuspensionVelocity=suspension.frontVelocity;
  state.rearSuspensionVelocity=suspension.rearVelocity;
  frontPivot.position.y=.36+state.frontSuspension+state.wheelieAngle*1.05;
  // The fork steers around its vertical axis; wheelie tilt is a separate pitch effect.
  frontPivot.rotation.y=state.steerAngle;
  frontPivot.rotation.z=state.wheelieAngle*.18;
  rearWheel.position.y=.36+state.rearSuspension;
  // Tyres visibly roll with travelled distance, including reverse movement.
  const wheelSpin=state.speed*dt/.345;
  rearWheel.rotation.x+=wheelSpin;
  frontWheel.rotation.x+=wheelSpin;
  scooterBody.position.y=.012-(state.frontSuspension+state.rearSuspension)*.3+state.wheelieAngle*.08+state.hopHeight;

  // Chassis lean follows the simulated lateral acceleration, with a comfortable limit.
  const leanTarget=state.vehicleDynamics.rollTarget;
  state.roll=THREE.MathUtils.damp(state.roll,leanTarget,8.5,dt);
  scooterBody.rotation.z=state.roll;
  const pose=stepRiderPose(state.riderPose,{dt,speed:state.speed,steer:state.steer,roll:state.roll,longitudinalAccel:state.longitudinalAccel,wheelieAngle:state.wheelieAngle,airborne:state.hopHeight>0?THREE.MathUtils.clamp(state.hopHeight/.45,0,1):0});
  const poseOffsets=getRiderPoseOffsets(pose);
  state.riderLean=pose.lean;state.riderPitch=pose.pitch;
  rider.rotation.z=poseOffsets.torsoRoll;
  rider.rotation.x=poseOffsets.torsoPitch;
  rider.position.x=THREE.MathUtils.damp(rider.position.x,-state.steer*.025+poseOffsets.balanceShift,3.2,dt);
  rider.position.y=THREE.MathUtils.damp(rider.position.y,pose.airborne*.035,4.5,dt);
  // Counter-roll at the helmet makes the rider look less rigid during cornering.
  rider.children.forEach((part)=>{if(part.userData.riderHead)part.rotation.z=poseOffsets.headCounterRoll;});
  state.cameraShake=THREE.MathUtils.damp(state.cameraShake,Math.min(.018,Math.abs(state.longitudinalAccel)*.0007+Math.abs(state.speed)*.00045),5,dt);
  const pitchTarget=THREE.MathUtils.clamp(-state.longitudinalAccel*.004-state.wheelieAngle*1.12,-.055,.43);
  scooterBody.rotation.x=THREE.MathUtils.damp(scooterBody.rotation.x,pitchTarget,6.5,dt);
  // Automatic first-person step-off after stopping; acceleration blends back to the cockpit.
  const fullyStopped=Math.abs(state.speed)<.22&&!throttle&&!brake;
  state.stoppedTimer=fullyStopped?state.stoppedTimer+dt:0;
  const dismountTarget=state.stoppedTimer>1.65?1:0;
  state.dismountBlend=THREE.MathUtils.damp(state.dismountBlend,dismountTarget,dismountTarget>state.dismountBlend?1.45:3.8,dt);
  if(state.dismountBlend>.82)ui.state.textContent='À PIED · TROTTINETTE À L’ARRÊT';
  if(state.dismountBlend<=.82)ui.state.textContent=state.wheelieAngle>.055?'ÉQUILIBRE · ROUE AVANT LEVÉE '+Math.round(state.wheelieAngle/.39*100)+'%':state.speed<-.1?'MARCHE ARRIÈRE':state.speed>.8?'EN MOUVEMENT':'À L\'ARRÊT';
  frontPivot.rotation.y=state.steerAngle;
  for(const wheel of wheelMeshes)wheel.rotation.x-=state.speed/.345*dt;

  const activeMode=getSpeedMode();
  state.battery=Math.max(0,state.battery-(throttle?vehicleTuning.batteryDrainOnThrottle*activeMode.drain:vehicleTuning.batteryDrainAtCoast)*dt*60);
  if(state.battery<=15&&!state.lowBatteryAlert){toast('Batterie faible · Rejoignez une borne de recharge.');state.lowBatteryAlert=true;}
  if(state.battery>18)state.lowBatteryAlert=false;
  if(state.battery<1&&state.speed>5)state.speed=THREE.MathUtils.damp(state.speed,4,1,dt);
  const kmh=Math.round(Math.abs(state.speed)*3.6);
  ui.speed.textContent=String(kmh).padStart(2,'0');
  if(ui.district){const x=scooterRoot.position.x;ui.district.textContent=x>96?'QUARTIER EST':x< -42?'QUARTIER OUEST':'QUARTIER CENTRAL';}
  updateCockpitDisplay();
  ui.speedFill.style.width=(kmh/(getModeSpeedLimit()*3.6)*100)+'%';
  ui.state.textContent=state.wheelieAngle>.055?'ÉQUILIBRE · ROUE AVANT LEVÉE '+Math.round(state.wheelieAngle/.39*100)+'%':state.speed<-.1?'MARCHE ARRIÈRE':state.speed>.8?'EN MOUVEMENT':'À L\'ARRÊT';
  ui.battery.textContent=Math.round(state.battery)+'%';
  brakeLampMat.emissiveIntensity=brake?2.8:1.4;
  headSpot.intensity=state.gameMinutes%1440<360||state.gameMinutes%1440>1180?3.5:0;
  updateAudio();

  // Stop, mount and dismount state machine: never leave the rider standing over the deck.
  const throttleHeld=Boolean(accelerate);
  // Only the mounted phase may reset the stop timer or start driving. Keep
  // standing/dismounting/mounting phases stable until their animation completes.
  if(state.mountPhase==='mounted'){
    if(Math.abs(state.speed)<.08&&!throttleHeld){state.stoppedTimer+=dt;}
    else{state.stoppedTimer=0;}
    if(state.stoppedTimer>1.15){state.mountPhase='dismounting';state.exitScooterBlend=0;}
  }
  if(state.mountPhase==='dismounting'){
    state.exitScooterBlend=THREE.MathUtils.clamp(state.exitScooterBlend+dt/1.05,0,1);
    state.dismountBlend=THREE.MathUtils.damp(state.dismountBlend,1,7,dt);
    const p=state.exitScooterBlend;
    rider.position.x=THREE.MathUtils.damp(rider.position.x, .52*Math.sin(p*Math.PI*.5),5,dt);
    rider.position.y=THREE.MathUtils.damp(rider.position.y,0,5,dt);
    rider.rotation.z=THREE.MathUtils.damp(rider.rotation.z,-.12*Math.sin(p*Math.PI),4,dt);
    if(p>=1){state.mountPhase='standing';state.dismountBlend=1;}
  }else if(state.mountPhase==='standing'){
    state.dismountBlend=THREE.MathUtils.damp(state.dismountBlend,1,8,dt);
    rider.position.x=THREE.MathUtils.damp(rider.position.x,.52,6,dt);
    rider.rotation.z=THREE.MathUtils.damp(rider.rotation.z,0,5,dt);
    if(throttleHeld){state.mountPhase='mounting';state.exitScooterBlend=1;state.stoppedTimer=0;}
  }else if(state.mountPhase==='mounting'){
    state.exitScooterBlend=THREE.MathUtils.clamp(state.exitScooterBlend-dt/1.05,0,1);
    state.dismountBlend=THREE.MathUtils.damp(state.dismountBlend,0,7,dt);
    const p=state.exitScooterBlend;
    rider.position.x=THREE.MathUtils.damp(rider.position.x,.52*Math.sin(p*Math.PI*.5),5,dt);
    rider.rotation.z=THREE.MathUtils.damp(rider.rotation.z,-.12*Math.sin(p*Math.PI),4,dt);
    if(p<=0){state.mountPhase='mounted';rider.position.set(0,0,0);rider.rotation.set(0,0,0);}
  }
  // Keep the original bounds as a final safety net if the player reaches the edge.
  if(Math.abs(oldX-scooterRoot.position.x)+Math.abs(oldZ-scooterRoot.position.z)>.7){
    state.lateralVelocity=THREE.MathUtils.clamp(state.lateralVelocity,-1.6,1.6);
  }
}

function updateCamera(dt){
  // Permanent cockpit view with bounded free-look, small suspension feedback and safe interpolation.
  const heading=scooterRoot.rotation.y+state.lookYaw;
  const pitch=state.lookPitch,horizontal=Math.cos(pitch);
  const forward=new THREE.Vector3(Math.sin(heading)*horizontal,Math.sin(pitch),Math.cos(heading)*horizontal);
  const speed=Math.abs(state.speed),bob=state.mode==='playing'?Math.sin(performance.now()*.007)*Math.min(speed*.0012,.014):0;
  const shake=state.mode==='playing'?state.cameraShake:0;
  const cockpitPos=new THREE.Vector3(Math.sin(performance.now()*.037)*shake,2.12+bob+Math.sin(performance.now()*.053)*shake,.42);
  // In first person the camera must sit behind the handlebar, not ahead of it.
  // This keeps the grips, brake levers and live LCD in the lower foreground as in a real ride.
  cockpitPos.z=-.42;
  const standingPos=new THREE.Vector3(-.92,1.72,.05);
  const desired=scooterBody.localToWorld(cockpitPos.lerp(standingPos,state.dismountBlend));
  const cockpitLook=desired.clone().addScaledVector(forward,27).add(new THREE.Vector3(0,-.58,0));
  // Slightly widen the cockpit framing so both grips and brake levers remain in view.
  const cockpitForward=new THREE.Vector3(Math.sin(heading)*horizontal,Math.sin(pitch),Math.cos(heading)*horizontal);
  const cockpitLookWide=desired.clone().addScaledVector(cockpitForward,25).add(new THREE.Vector3(0,-.88,0));
  const standingLook=scooterRoot.localToWorld(new THREE.Vector3(.05,1.58,3.8));
  const look=cockpitLookWide.lerp(standingLook,state.dismountBlend);
  const blend=1-Math.exp(-Math.max(0,Math.min(dt,.1))*9.5);
  camera.position.lerp(desired,blend);
  camera.lookAt(look);
}
function getGpsTarget(){const mission=profile.activeMission?getMissionById(profile.activeMission.id):null;if(!mission)return null;if(mission.target.type==='visit')return{x:mission.target.x,z:mission.target.z};if(mission.target.type==='tokens'){let best=null,bestDistance=Infinity;for(const token of cityTokens){if(!token.visible)continue;const d=Math.hypot(token.position.x-scooterRoot.position.x,token.position.z-scooterRoot.position.z);if(d<bestDistance){bestDistance=d;best={x:token.position.x,z:token.position.z};}}return best;}return null;}
function drawMinimap(){
  const c=ui.minimap,ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);
  const cx=c.width/2,cy=c.height/2,scale=.48,px0=scooterRoot.position.x,pz0=scooterRoot.position.z;
  const toX=x=>cx+(x-px0)*scale,toY=z=>cy-(z-pz0)*scale;
  ctx.fillStyle='#19272a';ctx.fillRect(0,0,c.width,c.height);
  // Draw simplified connected streets and district outline in map space.
  ctx.strokeStyle='#465650';ctx.lineWidth=7;ctx.lineCap='round';
  ctx.beginPath();
  for(const z of [-82,-24,42,105,-190,-262]){ctx.moveTo(toX(-90),toY(z));ctx.lineTo(toX(190),toY(z));}
  for(const x of [0,105,145]){ctx.moveTo(toX(x),toY(-330));ctx.lineTo(toX(x),toY(140));}
  ctx.stroke();
  ctx.fillStyle='rgba(182,194,175,.22)';
  for(const [x,z,w,d] of [...buildingSpecs.map(s=>[s[0],s[1],s[2],s[3]]),...waterfrontSpecs.map(s=>[s[0],s[1],s[2],s[3]])]){
    const xx=toX(x),yy=toY(z);ctx.fillRect(xx-w*scale/2,yy-d*scale/2,w*scale,d*scale);
  }
  for(const gate of raceGates){if(!gate.visible)continue;const gx=toX(gate.position.x),gy=toY(gate.position.z);ctx.fillStyle='#65e5ff';ctx.beginPath();ctx.arc(gx,gy,4,0,Math.PI*2);ctx.fill();}
  for(const token of cityTokens){if(!token.visible)continue;const tx=toX(token.position.x),ty=toY(token.position.z);ctx.fillStyle='#d4ff64';ctx.beginPath();ctx.arc(tx,ty,3,0,Math.PI*2);ctx.fill();}
  const gps=getGpsTarget(),gpsEl=document.getElementById('gps-line');
  if(gps){const route=planCityRoute({x:px0,z:pz0},gps);ctx.strokeStyle='rgba(101,229,255,.7)';ctx.lineWidth=2;ctx.setLineDash([4,4]);ctx.beginPath();if(route){route.forEach((point,index)=>{const x=toX(point.x),y=toY(point.z);if(index===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);});}else{ctx.moveTo(cx,cy);ctx.lineTo(toX(gps.x),toY(gps.z));}ctx.stroke();ctx.setLineDash([]);const gx=(gps.x-px0)*scale,gy=-(gps.z-pz0)*scale,far=Math.max(Math.abs(gx),Math.abs(gy)),limit=c.width/2-9,k=far>limit?limit/far:1;ctx.fillStyle='#65e5ff';ctx.beginPath();ctx.arc(cx+gx*k,cy+gy*k,5,0,Math.PI*2);ctx.fill();if(gpsEl){gpsEl.textContent='GPS · '+Math.round(routeLength(route||[{x:px0,z:pz0},gps]))+' m';gpsEl.classList.remove('hidden');}}else if(gpsEl)gpsEl.classList.add('hidden');
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-state.heading);ctx.fillStyle='#d4ff64';ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(5,6);ctx.lineTo(0,3);ctx.lineTo(-5,6);ctx.closePath();ctx.fill();ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1;ctx.strokeRect(.5,.5,c.width-1,c.height-1);
}
function updateClock(dt){
  state.gameMinutes=(state.gameMinutes+dt*.45)%1440;
  const hrs=Math.floor(state.gameMinutes/60),mins=Math.floor(state.gameMinutes%60);
  ui.clock.textContent=String(hrs).padStart(2,'0')+':'+String(mins).padStart(2,'0');
  // Smooth daylight curve with a long night, morning/evening transition and midday peak.
  const dayPhase=state.gameMinutes/1440;
  const sunHeight=Math.sin((dayPhase-.25)*Math.PI*2);
  const daylight=THREE.MathUtils.clamp((sunHeight+.16)/.82,0,1);
  const dusk=THREE.MathUtils.smoothstep(daylight,.06,.42);
  sun.intensity=.12+daylight*2.85;
  hemi.intensity=.34+daylight*1.48;
  fill.intensity=.08+daylight*.52;
  const nightSky=new THREE.Color(0x101c2a),daySky=new THREE.Color(0xa6c2c8),horizon=new THREE.Color(0xe4b99a);
  const sky=nightSky.clone().lerp(daySky,dusk).lerp(horizon,Math.max(0,1-Math.abs(daylight-.22)/.22)*.18);
  scene.background.copy(sky);scene.fog.color.copy(sky);
  sun.position.set(-65,8+daylight*92,-35);
  for(const lamp of scene.userData.streetLamps||[])lamp.intensity=THREE.MathUtils.damp(lamp.intensity,(1-daylight)*1.05,2.4,dt);
  headSpot.intensity=daylight<.22?3.5:0;
  headlight.emissiveIntensity=daylight<.22?1.8:.35;
  redLight.emissiveIntensity=state.mode==='playing'&&pressed('brake')?2.8:1.4;
}
// Menu camera shows the vehicle before entering the game.
const clock=new THREE.Clock();
const PHYSICS_STEP=1/120;
let physicsAccumulator=0;
function animate(){
  const frameDt=Math.min(clock.getDelta(),.1);
  updateGamepad();
  if(state.mode==='playing'){
    if(state.raceActive){state.raceElapsed+=frameDt;const timer=document.querySelector('#race-time');if(timer)timer.textContent=formatRaceTime(state.raceElapsed);}
    physicsAccumulator=Math.min(physicsAccumulator+frameDt,PHYSICS_STEP*8);
    while(physicsAccumulator>=PHYSICS_STEP){updateDriving(PHYSICS_STEP);physicsAccumulator-=PHYSICS_STEP;}
    updateClock(frameDt);
  }else if(state.mode==='menu'){
    physicsAccumulator=0;
    scooterRoot.rotation.y=Math.sin(performance.now()*.00025)*.045;
  }else{
    physicsAccumulator=0;
  }
  const walkTime=performance.now()*.001;
  for(const token of cityTokens){if(!token.visible)continue;const phase=walkTime*1.35+token.userData.phase;token.rotation.y=phase;token.position.y=1.28+Math.sin(phase*1.7)*.16;token.userData.core.rotation.x=phase*.6;token.userData.halo.rotation.z=phase*.4;}
  for(const npc of pedestrians){
    const activeWalkDt=state.mode==='playing'?frameDt:0;
    const phase=npc.userData.phase,step=state.mode==='playing'?Math.sin(walkTime*npc.userData.walkSpeed*3+phase):0;
    const agent=stepPedestrianAgent(npc.userData.agent,activeWalkDt);
    npc.position.z=agent.z;
    npc.rotation.y=agent.direction>0?0:Math.PI;
    npc.userData.legs[0].rotation.x=step*.28;npc.userData.legs[1].rotation.x=-step*.28;
    npc.userData.arms[0].rotation.x=-step*.2;npc.userData.arms[1].rotation.x=step*.2;
  }
  updateCamera(frameDt);
  if(state.mode==='playing')drawMinimap();
  renderer.render(scene,camera);
  requestAnimationFrame(animate);
}
function onResize(){
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  applyRenderScale();
}
window.addEventListener('resize',onResize);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    state.keys={};state.touch={};physicsAccumulator=0;
    if(state.waitingForBinding){state.waitingForBinding=null;renderKeyBindings();}
    if(state.mode==='playing')pauseGame();
  }
});

// Initial menu camera points at the scooter and the avenue.
camera.position.copy(scooterBody.localToWorld(new THREE.Vector3(0,2.12,.42)));
camera.lookAt(camera.position.clone().add(new THREE.Vector3(0,-.58,27)));
renderGarage();renderMissions();renderKeyBindings();updateProgressionLabels();updateLookToggle();
document.querySelector('#quality-select').value=state.quality;

document.querySelector('#sound-toggle').checked=state.sound;
document.querySelector('#vibration-toggle').checked=state.vibration;
setQuality(state.quality,false);
setTimeout(()=>ui.boot.classList.add('done'),650);
setTimeout(()=>ui.boot.classList.add('hidden'),1250);
if(matchMedia('(pointer:coarse)').matches){ui.touch.classList.add('hidden');}
animate();
