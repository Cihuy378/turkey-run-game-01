// Farmer AI: patrols, chases on sight, searches the last seen spot.
import {
  FARMER_CHASE_SPEED,
  FARMER_PATROL_SPEED,
  FARMER_RADIUS,
  FARMER_SEARCH_SPEED,
  FARMER_SIGHT_RANGE,
} from './config.js';
import { moveWithCollision } from './world.js';

export function createFarmer(start) {
  return {
    x: start.x,
    y: start.y,
    facing: -1,
    state: 'patrol',
    spotted: false,
    lastSeenX: start.x,
    lastSeenY: start.y,
    searchTime: 0,
    patrolTarget: null,
    lookAngle: 0,
  };
}

function steerToward(farmer, stage, targetX, targetY, speed, dt) {
  const dx = targetX - farmer.x;
  const dy = targetY - farmer.y;
  const length = Math.hypot(dx, dy);
  if (length < 6) return true;
  moveWithCollision(stage, farmer, (dx / length) * speed * dt, (dy / length) * speed * dt, FARMER_RADIUS);
  if (dx !== 0) farmer.facing = dx > 0 ? 1 : -1;
  farmer.lookAngle = Math.atan2(dy, dx);
  return false;
}

function predictTurkeyPath(turkey, distance) {
  const lead = Math.min(0.55, distance / 520);
  return {
    x: turkey.x + (turkey.velocityX || 0) * lead,
    y: turkey.y + (turkey.velocityY || 0) * lead,
  };
}

export function updateFarmer(farmer, stage, turkey, random, dt, speedBonus) {
  const distance = Math.hypot(turkey.x - farmer.x, turkey.y - farmer.y);
  const canSee = distance < FARMER_SIGHT_RANGE && !turkey.hidden;
  farmer.spotted = canSee;

  if (canSee) {
    farmer.state = 'chase';
    farmer.lastSeenX = turkey.x;
    farmer.lastSeenY = turkey.y;
    farmer.searchTime = 2.6;
  } else if (farmer.state === 'chase') {
    farmer.state = 'search';
  }

  if (farmer.state === 'chase') {
    const intercept = predictTurkeyPath(turkey, distance);
    steerToward(farmer, stage, intercept.x, intercept.y, FARMER_CHASE_SPEED + speedBonus, dt);
  } else if (farmer.state === 'search') {
    farmer.searchTime -= dt;
    const arrived = steerToward(farmer, stage, farmer.lastSeenX, farmer.lastSeenY, FARMER_SEARCH_SPEED + speedBonus, dt);
    if (arrived) farmer.lookAngle += dt * 2.4;
    if (farmer.searchTime <= 0) {
      farmer.state = 'patrol';
      farmer.patrolTarget = null;
    }
  } else {
    if (!farmer.patrolTarget) {
      farmer.patrolTarget = {
        x: 120 + random() * 1040,
        y: 140 + random() * 480,
      };
    }
    const arrived = steerToward(farmer, stage, farmer.patrolTarget.x, farmer.patrolTarget.y, FARMER_PATROL_SPEED + speedBonus, dt);
    if (arrived) farmer.patrolTarget = null;
  }
  return distance;
}
