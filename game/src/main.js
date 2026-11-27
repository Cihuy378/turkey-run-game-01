// Gobble Dash entry point: game state, loop, scoring and stage flow.
import {
  CORN_SCORE,
  DISTANCE_SCORE_PER_METRE,
  FARMER_CATCH_RANGE,
  START_LIVES,
  VIEW_HEIGHT,
  VIEW_WIDTH,
} from './config.js';
import { createAudio } from './audio.js';
import { createFarmer, updateFarmer } from './farmer-ai.js';
import { hazardHitsTurkey, updateHazards } from './hazards.js';
import { drawHud } from './hud.js';
import { createInput, endInputFrame, readMoveVector } from './input.js';
import { drawWorld } from './render-farm.js';
import { RESTART_BUTTON, START_BUTTON, drawEndScreen, drawPauseScreen, drawTitleScreen, pointInButton } from './screens.js';
import { createSeededRandom } from './seeded-random.js';
import { arrangeShotScene, readShotRequest } from './shots.js';
import { createTurkey, hurtTurkey, updateTurkey } from './turkey.js';
import { buildStage, reachedExit } from './world.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusLine = document.getElementById('status');
canvas.width = VIEW_WIDTH;
canvas.height = VIEW_HEIGHT;

const shotRequest = readShotRequest();
const random = createSeededRandom(shotRequest ? shotRequest.seed : 20261127);
const input = createInput(canvas);
const audio = createAudio();

const game = {
  mode: 'title',
  outcome: null,
  time: 0,
  score: 0,
  bestScore: 0,
  lives: START_LIVES,
  cornCollected: 0,
  stageCornCollected: 0,
  stage: null,
  turkey: null,
  farmer: null,
  wasSpotted: false,
  loadStage(stageIndex) {
    this.stage = buildStage(stageIndex, random);
    this.stageCornCollected = 0;
    this.turkey = createTurkey(this.stage.turkeyStart);
    this.farmer = createFarmer(this.stage.farmerStart);
  },
};

game.loadStage(0);
if (shotRequest) arrangeShotScene(game, shotRequest.scene);

function startRun() {
  game.mode = 'playing';
  game.outcome = null;
  game.score = 0;
  game.lives = START_LIVES;
  game.cornCollected = 0;
  game.time = 0;
  game.loadStage(0);
  audio.unlock();
  statusLine.textContent = 'The turkey is running. Reach the exit gate.';
}

function endRun(outcome) {
  game.mode = 'ended';
  game.outcome = outcome;
  game.bestScore = Math.max(game.bestScore, game.score);
  if (outcome === 'escaped') audio.win();
  else audio.lose();
  statusLine.textContent = outcome === 'escaped' ? 'The turkey escaped.' : 'The turkey was caught.';
}

function loseLife(reason) {
  if (game.turkey.invulnerableTime > 0) return;
  game.lives -= 1;
  audio.hit();
  statusLine.textContent = reason === 'farmer' ? 'The farmer grabbed the turkey.' : 'A hazard clipped the turkey.';
  if (game.lives <= 0) {
    endRun('caught');
    return;
  }
  hurtTurkey(game.turkey, game.stage);
  game.farmer.state = 'search';
  game.farmer.searchTime = 1.2;
  game.farmer.lastSeenX = game.stage.turkeyStart.x;
  game.farmer.lastSeenY = game.stage.turkeyStart.y;
}

function collectCorn() {
  for (const corn of game.stage.corn) {
    if (!corn.taken && Math.hypot(game.turkey.x - corn.x, game.turkey.y - corn.y) < 34) {
      corn.taken = true;
      game.cornCollected += 1;
      game.stageCornCollected += 1;
      game.score += CORN_SCORE;
      audio.corn();
    }
  }
}

function advanceStage() {
  if (game.stage.index === 0) {
    game.score += 500;
    audio.gate();
    const distance = game.turkey.distanceMetres;
    game.loadStage(1);
    game.turkey.distanceMetres = distance;
    statusLine.textContent = 'Into the kitchen. Reach the back door.';
  } else {
    game.score += 800 + game.lives * 150;
    endRun('escaped');
  }
}

function updatePlaying(dt) {
  game.time += dt;
  let move = readMoveVector(input);
  if (!move.active && input.pointerDown) {
    const dx = input.pointerX - game.turkey.x;
    const dy = input.pointerY - game.turkey.y;
    const length = Math.hypot(dx, dy);
    if (length > 14) move = { x: dx / length, y: dy / length, active: true };
  }
  const wantsDash = input.keys.has('shift');
  const beforeDistance = game.turkey.distanceMetres;
  const dashing = updateTurkey(game.turkey, game.stage, move, wantsDash, dt);
  if (dashing && game.turkey.dashTime > 0.28) audio.dash();
  if (game.turkey.stepTimer > 0.24 && game.turkey.moving) {
    game.turkey.stepTimer = 0;
    audio.step();
  }
  game.score += Math.floor((game.turkey.distanceMetres - beforeDistance) * DISTANCE_SCORE_PER_METRE * 10) / 10;
  game.score = Math.floor(game.score);

  const speedBonus = game.stage.index * 22;
  const farmerDistance = updateFarmer(game.farmer, game.stage, game.turkey, random, dt, speedBonus);
  if (game.farmer.spotted && !game.wasSpotted) audio.spotted();
  game.wasSpotted = game.farmer.spotted;

  updateHazards(game.stage, game.time, dt, random);
  collectCorn();

  if (farmerDistance < FARMER_CATCH_RANGE) loseLife('farmer');
  const hazard = hazardHitsTurkey(game.stage, game.turkey, game.time);
  if (hazard) loseLife(hazard);
  if (game.mode === 'playing' && reachedExit(game.stage, game.turkey.x, game.turkey.y)) advanceStage();
}

function handleButtons() {
  if (!input.clickedThisFrame) return;
  audio.unlock();
  if (game.mode === 'title' && pointInButton(START_BUTTON, input.pointerX, input.pointerY)) startRun();
  else if (game.mode === 'ended' && pointInButton(RESTART_BUTTON, input.pointerX, input.pointerY)) startRun();
}

function render() {
  drawWorld(ctx, game);
  drawHud(ctx, game);
  if (game.mode === 'title') drawTitleScreen(ctx, game);
  else if (game.mode === 'ended') drawEndScreen(ctx, game);
  else if (game.mode === 'paused') drawPauseScreen(ctx);
}

let lastTimestamp = performance.now();
function frame(timestamp) {
  const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
  lastTimestamp = timestamp;

  if (shotRequest) {
    render();
    window.__shotReady = true;
    return;
  }

  handleButtons();
  if (input.pressedThisFrame.has('p') || input.pressedThisFrame.has(' ')) {
    if (game.mode === 'playing') game.mode = 'paused';
    else if (game.mode === 'paused') game.mode = 'playing';
  }
  if (input.pressedThisFrame.has('enter') && game.mode !== 'playing') startRun();
  if (input.pressedThisFrame.has('r') && game.mode === 'ended') startRun();

  if (game.mode === 'playing') updatePlaying(dt);
  else game.time += dt;

  render();
  endInputFrame(input);
  requestAnimationFrame(frame);
}

render();
requestAnimationFrame(frame);
