import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CONTROL_ACTIONS, DEFAULT_CONTROLS } from '../src/gameplay/progression.mjs';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const js = await readFile(new URL('../src/main.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');

test('HTML : tous les identifiants sont uniques', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual([...new Set(duplicates)], []);
});

test('JavaScript : les sélecteurs HTML statiques existent', () => {
  const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  const selectors = [...new Set([...js.matchAll(/document\.querySelector\(['"]#([a-zA-Z0-9_-]+)['"]\)/g)].map(match => match[1]))];
  const missing = selectors.filter(id => !htmlIds.has(id));
  assert.deepEqual(missing, [], 'Un sélecteur JavaScript pointe vers un identifiant HTML absent');
});

test('Les écrans et fonctions d’interface essentiels sont présents', () => {
  const requiredIds = [
    'game-canvas','main-menu','garage-panel','missions-panel','settings-panel','hud',
    'pause-panel','touch-controls','scooter-catalog','mission-list','keybind-list',
    'reset-keybinds','garage-vehicle-count','garage-mission-count','minimap','settings-button','hud-missions-button',
    'touch-pause-button','look-toggle-button','touch-speed-mode','speed-mode-label','garage-parts','gps-line','race-button','race-status','race-time','race-record','district-label','hud-token-count','achievement-list',
    'hud-settings-close',
  ];
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const id of requiredIds) assert.ok(ids.has(id), 'Élément essentiel manquant : ' + id);
});

test('Les commandes tactiles principales existent une fois chacune', () => {
  const controls = [...html.matchAll(/data-control="([^"]+)"/g)].map(match => match[1]).sort();
  assert.deepEqual(controls, ['accelerate','brake','hop','left','right','wheelie']);
});

test('Le remappage couvre toutes les actions configurées', () => {
  assert.deepEqual(CONTROL_ACTIONS, ['accelerate','brake','left','right','wheelie','eco','normal','sport','charge','pause']);
  assert.ok(js.includes('assignControl(profile,binding,e.code)'));
  assert.ok(js.includes("document.querySelector('#reset-keybinds')"));
  assert.ok(js.includes('rebuildKeyMap()'));
});

test('La capture clavier peut être annulée et se réinitialise à la perte de focus', () => {
  assert.ok(js.includes("if(e.code==='Escape')"));
  assert.ok(js.includes("Modification des touches annulée."));
  assert.ok(js.includes("if(state.waitingForBinding){state.waitingForBinding=null;renderKeyBindings();}"));
});

test('Le regard libre se contrôle par glissement sans capturer définitivement la souris', () => {
  assert.ok(html.includes('id="look-toggle-button"'), 'Bouton pour activer ou libérer le regard manquant');
  assert.ok(js.includes("canvas.addEventListener('pointerdown'"), 'Début du glissement absent');
  assert.ok(js.includes("canvas.addEventListener('pointermove'"), 'Mouvement de souris/doigt absent');
  assert.ok(js.includes("canvas.addEventListener('pointerup'"), 'Fin du glissement absente');
  assert.ok(js.includes("event.pointerType==='touch'"), 'Sensibilité tactile dédiée absente');
  assert.ok(js.includes("ui.lookToggle?.addEventListener('click'"), 'Le bouton ne contrôle pas le regard');
  assert.ok(js.includes('state.lookEnabled'), 'État du regard libre absent');
  assert.ok(!js.includes('requestPointerLock'), 'Le curseur ne doit jamais être capturé par le navigateur');
});

test('La caméra reste verrouillée à la première personne', () => {
  const cameraStart = js.indexOf('function updateCamera(dt){');
  const minimapStart = js.indexOf('function drawMinimap(){', cameraStart);
  assert.notEqual(cameraStart, -1, 'Fonction de caméra absente');
  assert.notEqual(minimapStart, -1, 'Fin de la fonction de caméra absente');
  const cameraCode = js.slice(cameraStart, minimapStart);
  assert.ok(cameraCode.includes('scooterBody.localToWorld'), 'La caméra doit être placée au poste de pilotage');
  assert.ok(cameraCode.includes('camera.lookAt(look)'), 'La caméra doit regarder dans le sens de conduite');
  assert.ok(!cameraCode.includes('state.cameraMode'), 'Aucun mode de caméra externe ne doit subsister');
  assert.ok(!js.includes('cameraMode'), 'La caméra ne doit plus pouvoir basculer en troisième personne');
  assert.ok(!html.includes('camera-button') && !html.includes('touch-camera-button'), 'Aucun bouton ne doit permettre de quitter la première personne');
});

test('La boucle de rendu utilise le delta de frame existant pour la caméra', () => {
  const animateStart = js.indexOf('function animate(){');
  const resizeStart = js.indexOf('function onResize(){', animateStart);
  assert.notEqual(animateStart, -1, 'Boucle animate absente');
  assert.notEqual(resizeStart, -1, 'Fin de la zone de vérification absente');
  const animationLoop = js.slice(animateStart, resizeStart);
  assert.match(animationLoop, /const frameDt=/, 'Le delta de frame doit être calculé');
  assert.ok(animationLoop.includes('updateCamera(frameDt)'), 'La caméra doit utiliser le delta de frame calculé');
  assert.ok(animationLoop.includes('renderer.render(scene,camera)'), 'La scène 3D doit être rendue à chaque frame');
  assert.ok(animationLoop.includes('requestAnimationFrame(animate)'), 'La boucle de rendu doit continuer');
  assert.ok(!animationLoop.includes('updateCamera(dt)'), 'La boucle ne doit pas référencer une variable dt inexistante');
});

test('Les systèmes de jeu existants sont toujours présents', () => {
  const preserved = [
    'function startRide','function updateDriving','function updateGamepad',
    'function drawMinimap','function updateAudio','function setScooterColor',
    'function setQuality','function animate','function updateCamera',
    'function renderGarage','function renderMissions','function renderKeyBindings',
    'function updateProgressionLabels',
  ];
  for (const marker of preserved) assert.ok(js.includes(marker), 'Système à préserver manquant : ' + marker);
  for (const marker of ['SCOOTER_CATALOG','MISSION_CATALOG','loadProfile','saveProfile','updateMissionProgress']) {
    assert.ok(js.includes(marker), 'Système de progression à préserver manquant : ' + marker);
  }
});

test('Le design conserve une identité cohérente et accessible', () => {
  for (const token of ['--accent-soft','--accent-glow','--surface-glass','--surface-raised','--stroke-soft','--radius-panel','--radius-control']) {
    assert.ok(css.includes(token), 'Jeton de design manquant : ' + token);
  }
  assert.ok(css.includes(':focus-visible'), 'États de focus clavier absents');
  assert.ok(css.includes('prefers-reduced-motion:reduce'), 'Respect de la réduction des animations absent');
  assert.ok(css.includes('linear-gradient'), 'Les surfaces stylées doivent conserver leurs traitements visuels');
});

test('Le tactile prend en charge les zones sûres et le mode paysage', () => {
  assert.match(css, /pointer:\s*coarse/);
  assert.match(css, /safe-area-inset-(top|bottom|left|right)/);
  assert.match(css, /orientation:\s*landscape/);
  assert.ok(css.includes('.touch-utility'));
});


test('La conduite gagne une physique de roue avant levée et une commande de stunt', () => {
  assert.ok(js.includes("pressed('wheelie')&&!brake"), 'La figure doit demander la commande dédiée sans frein');
  assert.ok(js.includes('stepWheelie(state.wheelie'), 'Le wheelie doit utiliser le module d’équilibre');
  assert.ok(html.includes('id="garage-parts"'), 'L’atelier doit être présent');
  assert.ok(html.includes('id="gps-line"')&&js.includes('getGpsTarget'), 'Le GPS de mission doit être présent');
  assert.ok(js.includes('state.wheelieCharge=THREE.MathUtils.damp'), 'La montée progressive de charge du wheelie manque');
  assert.ok(js.includes('state.wheelie=stepWheelie(state.wheelie'), 'Le wheelie doit calculer son équilibre à chaque pas');
  assert.ok(js.includes('state.wheelieAngle*1.12,-.055,.43'), 'Le châssis doit réagir visuellement à la roue avant levée');
  assert.ok(js.includes("if(action==='wheelie'&&state.mode==='playing')"), 'La touche du wheelie doit déclencher la commande en jeu');
  assert.ok(html.includes('data-control="wheelie"'), 'Commande tactile de wheelie manquante');
  assert.ok(css.includes('.wheelie-button'), 'La commande tactile doit avoir un style dédié et responsive');
  assert.ok(js.includes('state.traction=THREE.MathUtils.damp'), 'La simulation doit suivre progressivement l’adhérence de surface');
});


test('La simulation enrichit le châssis, le pilote et le ressenti cockpit', () => {
  assert.ok(js.includes('state.riderLean=pose.lean'), 'Inclinaison progressive du pilote manquante');
  assert.ok(js.includes('state.riderPitch=pose.pitch'), 'Posture du pilote liée à accélération/wheelie manquante');
  assert.ok(js.includes('rider.rotation.z=poseOffsets.torsoRoll'), 'Le pilote doit suivre la dynamique de conduite');
  assert.ok(js.includes('rider.rotation.x=poseOffsets.torsoPitch'), 'Le torse doit répondre au freinage et au wheelie');
  assert.ok(js.includes('state.cameraShake=THREE.MathUtils.damp'), 'Retour caméra doux selon les accélérations manquant');
  assert.ok(js.includes('createSuspension()')&&js.includes('stepSuspension(state.suspension'), 'Le module de suspension doit être initialisé et intégré');
  assert.ok(js.includes('riderHeadSkin.userData.riderHead=true'), 'Le casque doit être marqué pour son animation secondaire');
  assert.ok(js.includes('const blend=1-Math.exp(-Math.max(0,Math.min(dt,.1))*9.5)'), 'La caméra doit utiliser un amortissement indépendant du FPS');
  assert.ok(js.includes('const dayPhase=state.gameMinutes/1440')&&js.includes('headlight.emissiveIntensity=daylight<.22?1.8:.35'), 'Le cycle jour/nuit doit ajuster le ciel et les feux');
  assert.ok(js.includes('const deadZone=value=>Math.abs(value)<.16?0'), 'La manette doit filtrer les petits mouvements de stick');
  assert.ok(js.includes('ctx.fillRect(xx-w*scale/2,yy-d*scale/2,w*scale,d*scale)'), 'La mini-carte doit représenter les vrais blocs de ville');
  assert.ok(js.includes('state.keys={};state.touch={};state.pad={};state.hopInputLast=false'), 'Une nouvelle session doit réinitialiser les entrées bloquées');
  assert.ok(js.includes('ui.settingsClose?.addEventListener(\'click\''), 'Les paramètres en conduite doivent avoir une commande explicite pour reprendre');
  assert.ok(js.includes("b.dataset.close==='settings-panel'&&state.settingsOpenedFromRide"), 'La fermeture par X des options doit reprendre la balade');
  assert.ok(js.includes('state.settingsOpenedFromRide&&!ui.settings.classList.contains(\'hidden\')'), 'Échap doit fermer les options en balade avant de reprendre');
  assert.ok(js.includes('state.settingsOpenedFromRide=true')&&js.includes('resumeGame()'), 'L’ouverture des options en conduite doit suspendre puis reprendre proprement');
  assert.ok(js.includes('createSuspension()')&&js.includes('stepSuspension(state.suspension'), 'Le module de suspension doit être initialisé et intégré');
  assert.ok(js.includes('riderHeadSkin.userData.riderHead=true'), 'Le casque doit être marqué pour son animation secondaire');
  assert.ok(js.includes('const blend=1-Math.exp(-Math.max(0,Math.min(dt,.1))*9.5)'), 'La caméra doit utiliser un amortissement indépendant du FPS');
  assert.ok(js.includes('const dayPhase=state.gameMinutes/1440')&&js.includes('headlight.emissiveIntensity=daylight<.22?1.8:.35'), 'Le cycle jour/nuit doit ajuster le ciel et les feux');
  assert.ok(js.includes('const deadZone=value=>Math.abs(value)<.16?0'), 'La manette doit filtrer les petits mouvements de stick');
  assert.ok(js.includes('ctx.fillRect(xx-w*scale/2,yy-d*scale/2,w*scale,d*scale)'), 'La mini-carte doit représenter les vrais blocs de ville');
  assert.ok(js.includes('state.keys={};state.touch={};state.pad={};state.hopInputLast=false'), 'Une nouvelle session doit réinitialiser les entrées bloquées');
  assert.ok(js.includes('stepSuspension(state.suspension'), 'La suspension dynamique testée doit être branchée dans la boucle');
  assert.ok(js.includes('state.hopHeight=Math.max(0,state.hopHeight+state.hopVelocity*dt)'), 'Saut virtuel avec gravité manquant');
  assert.ok(js.includes('state.hopHeight<.03'), 'Le saut doit être relancé seulement après retour au sol');
  assert.ok(js.includes('frontPivot.rotation.y=state.steerAngle'), 'La fourche avant doit suivre l’angle de direction');
  assert.ok(js.includes('wheel.rotation.x-=state.speed/.345*dt'), 'Rotation des roues liée à la vitesse manquante');
  assert.ok(js.includes('2.12+bob'), 'La vue cockpit doit être relevée pour mieux voir la route');
  assert.ok(js.includes('function updateCockpitDisplay()'), 'Le compteur LCD 3D dynamique manque');
  assert.ok(js.includes('dashCtx.fillText(String(kmh).padStart(2,\'0\')'), 'La vitesse doit apparaître sur le compteur physique du cockpit');
  assert.ok(js.includes('state.stoppedTimer>1.65'), 'La transition de descente à l’arrêt doit être temporisée');
  assert.ok(js.includes('state.dismountBlend=THREE.MathUtils.damp'), 'L’animation de descente/remontée doit être progressive');
  assert.ok(js.includes('standingPos=new THREE.Vector3(-.92,1.72,.05)'), 'La vue doit passer sur le côté de la trottinette à pied');
  assert.ok(js.includes('addScaledVector(forward,27)'), 'Le regard doit porter plus loin sur la route');
  assert.ok(html.includes('class="speed-scale"'), 'Graduations de vitesse absentes');
  assert.ok(html.includes('data-control="hop"'), 'Commande tactile de saut absente');
  assert.ok(js.includes("e.code==='ShiftLeft'||e.code==='ShiftRight'"), 'Commande clavier de saut absente');
});

test('L’exploration ouverte présente 12 collectibles persistants et des badges',()=>{
  assert.ok(js.includes('TOKEN_CATALOG.forEach(token=>createCityToken(token.id,token.x,token.z))'),'Placement des jetons dans la ville manquant');
  assert.ok(js.includes('collectToken(profile,token.userData.id)'),'Récompense de collection manquante');
  assert.ok(js.includes('profile.collectedTokens.includes(token.userData.id)'),'Sauvegarde des jetons récupérés absente');
  assert.ok(js.includes('createChargingHub(-70,118)'),'Point d’intérêt station de recharge absent');
  assert.ok(js.includes('createPlaza(70,0)'),'Place urbaine exploratoire absente');
  assert.ok(html.includes('id="hud-token-count"'),'Compteur de collection HUD absent');
  assert.ok(html.includes('id="achievement-list"'),'Liste des badges absente');
  assert.ok(html.includes('id="token-progress-fill"'),'Barre de progression des jetons absente');
  assert.ok(js.includes("createPlaza(70,0)"),'Place hors des voies de circulation absente');
  assert.ok(js.includes("mission.target.type==='tokens'"),'Mission de collecte affichée sans progression');
  assert.ok(css.includes('.achievement-row.unlocked'),'Style de badge débloqué absent');
});

test('La course urbaine possède ses checkpoints, son chronomètre et ses récompenses',()=>{
  assert.ok(js.includes('raceRoute.forEach((point,index)=>createRaceGate(point.x,point.z,index))'),'Portes de course absentes');
  assert.ok(js.includes('state.raceElapsed+=frameDt'),'Chronomètre de course absent');
  assert.ok(js.includes('completeCityRace(profile,state.raceElapsed)'),'Récompense de course absente');
  assert.ok(html.includes('id="race-button"'),'Bouton pour lancer la course absent');
  assert.ok(html.includes('id="race-status"'),'HUD de course absent');
  assert.ok(html.includes('id="race-time"'),'Chronomètre visible absent');
  assert.ok(css.includes('.race-status'),'Style du HUD de course absent');
});

test('Le HUD affiche dynamiquement le quartier exploré',()=>{
  assert.ok(html.includes('id="district-label"'),'Le libellé de quartier manque');
  assert.ok(js.includes("ui.district.textContent=x>96?'QUARTIER EST':x< -42?'QUARTIER OUEST':'QUARTIER CENTRAL'"),'Le HUD ne détecte pas les quartiers selon la position');
});
test('La recharge possède une commande configurable et des bornes interactives',()=>{
  assert.ok(js.includes('const chargingStations = []'),'Le registre des bornes manque');
  assert.ok(js.includes('chargingStations.push({x,z,group:g})'),'Les bornes ne sont pas enregistrées');
  assert.ok(js.includes('function rechargeAtStation()'),'La recharge à proximité ne fonctionne pas');
  assert.ok(js.includes('nearestDistance>6'),'La recharge doit exiger la proximité d’une borne');
  assert.ok(js.includes('state.battery=100'),'La recharge doit remplir la batterie du jeu');
  assert.ok(js.includes("action==='charge'&&state.mode==='playing'"),'La touche configurable de recharge n’est pas branchée');
  assert.ok(html.includes('id="touch-charge-button"'),'Le bouton de recharge tactile manque');
  assert.ok(js.includes('createChargingHub(185,157)'),'La borne du quartier Est manque');
});
test('Le quartier Est ajoute un réseau routier connecté, des bâtiments et un parc',()=>{
  assert.ok(js.includes('function createEastDistrict()'),'La construction du quartier Est manque');
  assert.ok(js.includes('road(105,-2,14,260)')&&js.includes('road(145,-2,18,260)'),'Les avenues du quartier Est manquent');
  assert.ok(js.includes('const eastBlocks=['),'Le plan de bâtiments du quartier Est manque');
  assert.ok(js.includes('createBuilding(...spec,buildingSpecs.length+index)'),'Les bâtiments du nouveau quartier ne sont pas instanciés');
  assert.ok(js.includes('eastPocketPark'),'Le petit parc du quartier Est manque');
  assert.ok(js.includes('createTree(x,z,s,v)'),'La végétation du parc manque');
  assert.ok(js.includes('createEastDistrict();'),'Le quartier doit être réellement ajouté à la scène');
});

test('Les trois modes de vitesse sont visibles et équilibrent plafond, accélération et batterie',()=>{
  assert.ok(html.includes('data-speed-mode="0"')&&html.includes('data-speed-mode="1"')&&html.includes('data-speed-mode="2"'),'Les trois sélecteurs ECO/NORMAL/SPORT manquent');
  assert.ok(js.includes("name:'ECO',label:'ÉCONOMIE',cap:.82,accel:.72,drain:.62"),'Le mode économie doit réduire vitesse, accélération et consommation');
  assert.ok(js.includes("name:'NORMAL',label:'NORMAL',cap:1,accel:1,drain:1"),'Le mode normal doit conserver le réglage de base');
  assert.ok(js.includes("name:'SPORT',label:'SPORT BOOST',cap:1.92,accel:1.22,drain:2.35"),'Le boost sport doit ouvrir un plafond supérieur à 50 km/h et consommer plus');
  assert.ok(js.includes('state.speedMode=1'),'La conduite doit démarrer en mode normal');
  assert.ok(DEFAULT_CONTROLS.eco==='Digit1'&&DEFAULT_CONTROLS.normal==='Digit2'&&DEFAULT_CONTROLS.sport==='Digit3','Les trois modes doivent être configurables avec les touches 1/2/3');
  assert.ok(js.includes("document.querySelector('#touch-speed-mode')?.addEventListener('click'"),'Le changement de mode tactile doit fonctionner');
  assert.ok(js.includes('state.speed=THREE.MathUtils.clamp(state.speed,-vehicleTuning.maxReverseSpeed,getModeSpeedLimit())'),'La vitesse doit respecter le plafond choisi');
});


test('Le GPS de minimap utilise un planificateur routier et affiche une distance d’itinéraire',()=>{
  assert.ok(js.includes("import {planCityRoute,routeLength} from './gameplay/route-planner.mjs'"),'Le module GPS routier manque');
  assert.ok(js.includes('const route=planCityRoute({x:px0,z:pz0},gps)'),'La minimap doit calculer un itinéraire');
  assert.ok(js.includes("gpsEl.textContent='GPS · '+Math.round(routeLength(route||[{x:px0,z:pz0},gps]))+' m'"),'La distance doit être liée à la longueur du trajet estimé');
});
test('Les PNJ d’ambiance se figent hors conduite',()=>{
  assert.ok(js.includes("const activeWalkDt=state.mode==='playing'?frameDt:0"),'Le delta piéton doit être nul hors conduite');
  assert.ok(js.includes("step=state.mode==='playing'?Math.sin(walkTime*npc.userData.walkSpeed*3+phase):0"),'Les animations de marche doivent être figées en pause');
});


test('Les surfaces modulent le roulement et une batterie vide coupe l’accélération moteur',()=>{
  assert.ok(js.includes('getSurfaceRollingResistance(surface)/.8'),'La résistance au roulement doit dépendre de la surface');
  assert.ok(js.includes('(state.battery>0?1:0)'),'Le moteur ne doit plus accélérer avec une batterie vide');
  assert.ok(js.includes("toast('Batterie faible · Rejoignez une borne de recharge.')"),'L’avertissement de batterie faible manque');
  assert.ok(js.includes('if(state.battery>18)state.lowBatteryAlert=false'),'Le warning doit pouvoir se réarmer après recharge');
});

test('La caméra première personne est reculée pour cadrer guidon, poignées et écran LCD',()=>{
  assert.ok(js.includes('cockpitPos.z=-.42'),'La caméra cockpit doit se placer derrière le guidon');
  assert.ok(js.includes('const cockpitLookWide=desired.clone().addScaledVector(cockpitForward,25).add(new THREE.Vector3(0,-.88,0))'),'Le cadrage du cockpit doit inclure le guidon et l’écran');
  assert.ok(js.includes('const look=cockpitLookWide.lerp(standingLook,state.dismountBlend)'),'La caméra cockpit doit garder une transition propre vers la vue à pied');
  assert.ok(js.includes('Cockpit LCD with a live digital speed and battery readout'),'Le tableau de bord 3D en direct doit être présent');
  assert.ok(js.includes('Handlebar clamp, grips and brake levers'),'Le guidon et ses poignées/freins doivent être modélisés');
});


test('automatic stop dismount and safe remount are implemented',()=>{const src=js;assert.match(src,/state\.stoppedTimer>1\.15/);assert.match(src,/state\.mountPhase='dismounting'/);assert.match(src,/state\.mountPhase==='standing'/);assert.match(src,/rawThrottle&&state\.mountPhase==='standing'/);assert.match(src,/const throttle=rawThrottle&&state\.mountPhase==='mounted'/,'Le moteur doit rester coupé pendant le démontage, à pied et pendant la remontée');assert.match(src,/if\(state\.mountPhase==='mounted'\)\{/,'Le timer d’arrêt ne doit pas écraser les phases de remontée/démontage');assert.match(src,/state\.dismountBlend/);});


test('Le modèle 3D de la trottinette possède un deck sculpté, des gardes-boue et des rayons',()=>{const src=js;assert.match(src,/Sculpted deck, battery belly, tapered nose\/rear/,'Le deck détaillé et son carénage doivent exister');assert.match(src,/Front and rear wheel guards follow the tyre curvature/,'Les garde-boue doivent suivre la courbe des roues');assert.match(src,/Realistic open spoke pattern/,'Les roues doivent avoir un dessin de rayons, pas seulement des disques');assert.match(src,/batteryCover/,'Le carénage batterie doit être visible');assert.match(src,/sideAccent/,'Le détail de finition latérale manque');assert.match(src,/Floating ventilated brake rotor/,'Les disques de frein ventilés manquent');assert.match(src,/Dual telescopic fork tubes/,'La fourche télescopique détaillée manque');assert.match(src,/Fine raised grip ribs/,'La texture des poignées manque');assert.match(src,/Brake master cylinder, hinged lever blade/,'Les leviers et commandes de frein détaillés manquent');assert.match(src,/brakeLampMat\.emissiveIntensity=brake\?3\.2:1\.15/,'Le feu arrière doit réagir au freinage');});
test('scooter cockpit includes paired rear-view mirror housings and stalks',()=>{assert.match(js,/Compact rear-view mirrors/);assert.match(js,/mirrorHousing/);assert.match(js,/mirrorGlass/);assert.match(js,/mirrorJoint/);});
