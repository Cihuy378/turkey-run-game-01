// The turkey: movement, dash stamina, hiding and distance tracking.
import {
  DASH_COOLDOWN,
  DASH_SECONDS,
  TURKEY_DASH_SPEED,
  TURKEY_RADIUS,
  TURKEY_SPEED,
} from './config.js';
import { isHiddenIn, moveWithCollision } from './world.js';

export function createTurkey(start) {
  return {
    x: start.x,
    y: start.y,
    facing: 1,
    dashTime: 0,
    dashCooldown: 0,
    invulnerableTime: 0,
    hidden: false,
    moving: false,
    distanceMetres: 0,
    stepTimer: 0,
    velocityX: 0,
    velocityY: 0,
    feathers: [],
  };
}

export function updateTurkey(turkey, stage, move, wantsDash, dt) {
  turkey.dashCooldown = Math.max(0, turkey.dashCooldown - dt);
  turkey.invulnerableTime = Math.max(0, turkey.invulnerableTime - dt);
  turkey.hidden = isHiddenIn(stage, turkey.x, turkey.y);

  if (wantsDash && turkey.dashCooldown <= 0 && move.active) {
    turkey.dashTime = DASH_SECONDS;
    turkey.dashCooldown = DASH_COOLDOWN;
  }
  const dashing = turkey.dashTime > 0;
  turkey.dashTime = Math.max(0, turkey.dashTime - dt);
  const speed = dashing ? TURKEY_DASH_SPEED : TURKEY_SPEED;
  turkey.moving = move.active;

  if (move.active) {
    const beforeX = turkey.x;
    const beforeY = turkey.y;
    moveWithCollision(stage, turkey, move.x * speed * dt, move.y * speed * dt, TURKEY_RADIUS);
    if (move.x !== 0) turkey.facing = move.x > 0 ? 1 : -1;
    turkey.velocityX = (turkey.x - beforeX) / Math.max(dt, 0.001);
    turkey.velocityY = (turkey.y - beforeY) / Math.max(dt, 0.001);
    turkey.distanceMetres += Math.hypot(turkey.x - beforeX, turkey.y - beforeY) / 46;
    turkey.stepTimer += dt;
    if (dashing) spawnDashFeather(turkey);
  } else {
    turkey.velocityX = 0;
    turkey.velocityY = 0;
  }
  updateFeathers(turkey, dt);
  return dashing;
}

function spawnDashFeather(turkey) {
  turkey.feathers.push({
    x: turkey.x - turkey.facing * 18,
    y: turkey.y + 6,
    drift: (turkey.feathers.length % 5) - 2,
    age: 0,
  });
  if (turkey.feathers.length > 14) turkey.feathers.shift();
}

function updateFeathers(turkey, dt) {
  for (const feather of turkey.feathers) {
    feather.age += dt;
    feather.x += feather.drift * dt * 6;
    feather.y += dt * 14;
  }
  turkey.feathers = turkey.feathers.filter((feather) => feather.age < 0.55);
}

export function hurtTurkey(turkey, stage) {
  turkey.x = stage.turkeyStart.x;
  turkey.y = stage.turkeyStart.y;
  turkey.invulnerableTime = 1.6;
  turkey.dashTime = 0;
}
