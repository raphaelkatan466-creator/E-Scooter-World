import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CONTROL_ACTIONS } from '../src/gameplay/progression.mjs';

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
    'reset-keybinds','garage-vehicle-count','garage-mission-count','minimap','camera-button','settings-button','hud-missions-button',
    'touch-camera-button','touch-pause-button',
  ];
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const id of requiredIds) assert.ok(ids.has(id), 'Élément essentiel manquant : ' + id);
});

test('Les commandes tactiles principales existent une fois chacune', () => {
  const controls = [...html.matchAll(/data-control="([^"]+)"/g)].map(match => match[1]).sort();
  assert.deepEqual(controls, ['accelerate','brake','left','right']);
});

test('Le remappage couvre toutes les actions configurées', () => {
  assert.deepEqual(CONTROL_ACTIONS, ['accelerate','brake','left','right','camera','pause']);
  assert.ok(js.includes('assignControl(profile,binding,e.code)'));
  assert.ok(js.includes("document.querySelector('#reset-keybinds')"));
  assert.ok(js.includes('rebuildKeyMap()'));
});

test('La capture clavier peut être annulée et se réinitialise à la perte de focus', () => {
  assert.ok(js.includes("if(e.code==='Escape')"));
  assert.ok(js.includes("Modification des touches annulée."));
  assert.ok(js.includes("if(state.waitingForBinding){state.waitingForBinding=null;renderKeyBindings();}"));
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
