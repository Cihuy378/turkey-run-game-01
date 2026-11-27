// Stage layouts: obstacles, hiding spots, corn, hazards and exit gates.
import { ARENA } from './config.js';

function rect(x, y, w, h, kind) {
  return { shape: 'rect', x, y, w, h, kind };
}
function circle(x, y, r, kind) {
  return { shape: 'circle', x, y, r, kind };
}

export function buildStage(stageIndex, random) {
  if (stageIndex === 1) return buildKitchenStage(random);
  return buildFarmStage(random);
}

function buildFarmStage(random) {
  const jitter = () => Math.floor(random() * 14) - 7;
  return {
    index: 0,
    name: 'Farmyard Dash',
    turkeyStart: { x: 150, y: 560 },
    farmerStart: { x: 1080, y: 170 },
    exitGate: { x: 1168, y: 118, w: 62, h: 86 },
    obstacles: [
      rect(300, 210, 150, 26, 'fence'),
      rect(300, 210, 26, 150, 'fence'),
      rect(620, 330, 190, 26, 'fence'),
      rect(880, 470, 26, 150, 'fence'),
      circle(520, 520, 44, 'hay'),
      circle(1010, 330, 40, 'hay'),
      circle(210, 330, 38, 'pumpkin'),
    ],
    hideSpots: [
      circle(430, 150, 56, 'bush'),
      circle(760, 560, 62, 'bush'),
      circle(150, 430, 48, 'bush'),
      circle(1120, 560, 54, 'bush'),
    ],
    corn: [
      { x: 360 + jitter(), y: 470, taken: false },
      { x: 700 + jitter(), y: 210, taken: false },
      { x: 980 + jitter(), y: 580, taken: false },
      { x: 560 + jitter(), y: 620, taken: false },
    ],
    ovens: [{ x: 1085, y: 470, phase: 0 }],
    knifeTraps: [{ x: 640, y: 470, angle: 0.4 }],
    fallingKnives: [],
  };
}

function buildKitchenStage(random) {
  const jitter = () => Math.floor(random() * 12) - 6;
  return {
    index: 1,
    name: 'Kitchen Breakout',
    turkeyStart: { x: 130, y: 600 },
    farmerStart: { x: 640, y: 170 },
    exitGate: { x: 1148, y: 560, w: 66, h: 92 },
    obstacles: [
      rect(260, 260, 220, 44, 'counter'),
      rect(560, 420, 240, 44, 'counter'),
      rect(860, 240, 44, 210, 'counter'),
      rect(180, 470, 44, 140, 'counter'),
      circle(420, 560, 36, 'pot'),
      circle(1020, 430, 38, 'pot'),
    ],
    hideSpots: [
      circle(330, 160, 52, 'pantry'),
      circle(760, 610, 56, 'pantry'),
      circle(1090, 170, 50, 'pantry'),
    ],
    corn: [
      { x: 470 + jitter(), y: 170, taken: false },
      { x: 700 + jitter(), y: 560, taken: false },
      { x: 1040 + jitter(), y: 300, taken: false },
    ],
    ovens: [
      { x: 150, y: 190, phase: 0 },
      { x: 1120, y: 330, phase: 1.4 },
    ],
    knifeTraps: [{ x: 640, y: 300, angle: 1.1 }],
    fallingKnives: [],
  };
}

export function collidesWithWorld(stage, x, y, radius) {
  if (x < ARENA.left + radius || x > ARENA.right - radius) return true;
  if (y < ARENA.top + radius || y > ARENA.bottom - radius) return true;
  for (const obstacle of stage.obstacles) {
    if (obstacle.shape === 'circle') {
      if (Math.hypot(x - obstacle.x, y - obstacle.y) < radius + obstacle.r) return true;
    } else {
      const nearX = Math.max(obstacle.x, Math.min(x, obstacle.x + obstacle.w));
      const nearY = Math.max(obstacle.y, Math.min(y, obstacle.y + obstacle.h));
      if (Math.hypot(x - nearX, y - nearY) < radius) return true;
    }
  }
  return false;
}

export function moveWithCollision(stage, actor, dx, dy, radius) {
  if (!collidesWithWorld(stage, actor.x + dx, actor.y, radius)) actor.x += dx;
  if (!collidesWithWorld(stage, actor.x, actor.y + dy, radius)) actor.y += dy;
}

export function isHiddenIn(stage, x, y) {
  return stage.hideSpots.some((spot) => Math.hypot(x - spot.x, y - spot.y) < spot.r);
}

export function reachedExit(stage, x, y) {
  const gate = stage.exitGate;
  return x > gate.x - 8 && x < gate.x + gate.w + 8 && y > gate.y - 8 && y < gate.y + gate.h + 8;
}
