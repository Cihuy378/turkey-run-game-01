// All canvas art: farmyard and kitchen backdrops, turkey, farmer, hazards.
import { ARENA, PALETTE, VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { ovenFlameActive, ovenWarns } from './hazards.js';

export function drawWorld(ctx, game) {
  if (game.stage.index === 1) drawKitchenBackdrop(ctx, game.time);
  else drawFarmBackdrop(ctx, game.time);
  drawExitGate(ctx, game.stage);
  for (const spot of game.stage.hideSpots) drawHideSpot(ctx, spot, game.stage.index);
  for (const obstacle of game.stage.obstacles) drawObstacle(ctx, obstacle);
  for (const corn of game.stage.corn) if (!corn.taken) drawCorn(ctx, corn.x, corn.y, game.time);
  for (const oven of game.stage.ovens) drawOven(ctx, oven, game.time);
  for (const trap of game.stage.knifeTraps) drawKnifeTrap(ctx, trap);
  for (const knife of game.stage.fallingKnives) drawFallingKnife(ctx, knife);
  drawFarmerSight(ctx, game.farmer);
  if (game.mode !== 'title') {
    drawFarmer(ctx, game.farmer, game.time);
    drawTurkey(ctx, game.turkey, game.time);
  }
}

function drawFarmBackdrop(ctx, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  sky.addColorStop(0, '#f7c873');
  sky.addColorStop(0.35, '#e8a558');
  sky.addColorStop(1, '#c47b3a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#8fae4a';
  ctx.fillRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
  ctx.fillStyle = '#b98a52';
  ctx.beginPath();
  ctx.ellipse(640, 420, 520, 190, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(146,102,52,0.55)';
  for (let i = 0; i < 18; i += 1) {
    const patchX = 180 + ((i * 211) % 900);
    const patchY = 270 + ((i * 83) % 300);
    ctx.beginPath();
    ctx.ellipse(patchX, patchY, 34 + (i % 4) * 9, 10 + (i % 3) * 4, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,243,214,0.16)';
  for (let i = 0; i < 26; i += 1) {
    const x = 70 + ((i * 173) % 1140);
    const y = 120 + ((i * 97) % 540);
    ctx.fillRect(x, y, 26, 5);
  }
  drawBarn(ctx, 70, 132);
  drawTree(ctx, 1180, 620, time);
  drawTree(ctx, 90, 650, time + 2);
  ctx.strokeStyle = '#7a4a21';
  ctx.lineWidth = 8;
  ctx.strokeRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
}

function drawKitchenBackdrop(ctx, time) {
  ctx.fillStyle = '#5b3a24';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#d9b98a';
  ctx.fillRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
  ctx.strokeStyle = 'rgba(122,74,33,0.35)';
  ctx.lineWidth = 2;
  for (let x = ARENA.left; x < ARENA.right; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, ARENA.top); ctx.lineTo(x, ARENA.bottom); ctx.stroke();
  }
  for (let y = ARENA.top; y < ARENA.bottom; y += 64) {
    ctx.beginPath(); ctx.moveTo(ARENA.left, y); ctx.lineTo(ARENA.right, y); ctx.stroke();
  }
  ctx.fillStyle = '#a63d2a';
  ctx.fillRect(420, 100, 440, 34);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THANKSGIVING KITCHEN', 640, 123);
  ctx.strokeStyle = '#3d2412';
  ctx.lineWidth = 8;
  ctx.strokeRect(ARENA.left, ARENA.top, ARENA.right - ARENA.left, ARENA.bottom - ARENA.top);
  void time;
}

function drawBarn(ctx, x, y) {
  ctx.fillStyle = PALETTE.barnRed;
  ctx.fillRect(x, y + 30, 150, 92);
  ctx.fillStyle = '#7c2d1e';
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 34); ctx.lineTo(x + 75, y - 18); ctx.lineTo(x + 158, y + 34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.fillRect(x + 58, y + 62, 36, 60);
  ctx.strokeStyle = '#7c2d1e';
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 58, y + 62, 36, 60);
  ctx.beginPath(); ctx.moveTo(x + 58, y + 62); ctx.lineTo(x + 94, y + 122); ctx.moveTo(x + 94, y + 62); ctx.lineTo(x + 58, y + 122); ctx.stroke();
}

function drawTree(ctx, x, y, time) {
  ctx.fillStyle = '#6d4420';
  ctx.fillRect(x - 7, y, 14, 52);
  ctx.fillStyle = '#c65f21';
  ctx.beginPath(); ctx.arc(x, y - 18, 38, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e07b2a';
  ctx.beginPath(); ctx.arc(x - 24, y - 4, 26, 0, Math.PI * 2); ctx.arc(x + 24, y - 6, 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(224,123,42,0.7)';
  const leafX = x + Math.sin(time * 0.9) * 20;
  ctx.beginPath(); ctx.ellipse(leafX, y + 34 + (time * 12) % 22, 7, 4, 0.6, 0, Math.PI * 2); ctx.fill();
}

function drawExitGate(ctx, stage) {
  const gate = stage.exitGate;
  ctx.fillStyle = '#2f6b2f';
  ctx.fillRect(gate.x, gate.y, gate.w, gate.h);
  ctx.fillStyle = '#8fd14f';
  ctx.fillRect(gate.x + 6, gate.y + 6, gate.w - 12, gate.h - 12);
  ctx.fillStyle = '#173d17';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT', gate.x + gate.w / 2, gate.y + gate.h / 2 - 4);
  ctx.font = '12px Georgia, serif';
  ctx.fillText('gate', gate.x + gate.w / 2, gate.y + gate.h / 2 + 15);
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath();
  ctx.moveTo(gate.x + gate.w / 2 - 10, gate.y + 14);
  ctx.lineTo(gate.x + gate.w / 2 + 12, gate.y + 14);
  ctx.lineTo(gate.x + gate.w / 2 + 2, gate.y + 26);
  ctx.closePath(); ctx.fill();
}

function drawHideSpot(ctx, spot, stageIndex) {
  if (stageIndex === 1) {
    ctx.fillStyle = 'rgba(122,74,33,0.55)';
    ctx.beginPath(); ctx.arc(spot.x, spot.y, spot.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a4a21';
    ctx.fillRect(spot.x - 30, spot.y - 18, 60, 36);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('PANTRY', spot.x, spot.y + 4);
    return;
  }
  ctx.fillStyle = '#5d7d2e';
  ctx.beginPath(); ctx.arc(spot.x, spot.y, spot.r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a9a3d';
  for (let i = 0; i < 7; i += 1) {
    const angle = (i / 7) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(spot.x + Math.cos(angle) * spot.r * 0.55, spot.y + Math.sin(angle) * spot.r * 0.5, 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#c65f21';
  ctx.beginPath(); ctx.arc(spot.x - 14, spot.y - 8, 5, 0, Math.PI * 2); ctx.arc(spot.x + 16, spot.y + 10, 5, 0, Math.PI * 2); ctx.fill();
}

function drawObstacle(ctx, obstacle) {
  if (obstacle.shape === 'circle') {
    if (obstacle.kind === 'hay') {
      ctx.fillStyle = '#e3b959';
      ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, obstacle.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b98a2e'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, obstacle.r * 0.62, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, obstacle.r * 0.3, 0, Math.PI * 2); ctx.stroke();
    } else if (obstacle.kind === 'pumpkin') {
      ctx.fillStyle = PALETTE.pumpkin;
      ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, obstacle.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#a8541c'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(obstacle.x, obstacle.y, obstacle.r * 0.55, obstacle.r, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#5d7d2e'; ctx.fillRect(obstacle.x - 4, obstacle.y - obstacle.r - 8, 8, 12);
    } else {
      ctx.fillStyle = '#8b98a5';
      ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, obstacle.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#cfd6dd';
      ctx.beginPath(); ctx.arc(obstacle.x, obstacle.y, obstacle.r * 0.72, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }
  if (obstacle.kind === 'counter') {
    ctx.fillStyle = '#8a5a33';
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.w, obstacle.h);
    ctx.fillStyle = '#d9b98a';
    ctx.fillRect(obstacle.x + 4, obstacle.y + 4, obstacle.w - 8, 10);
    ctx.fillStyle = '#5b3a24';
    ctx.fillRect(obstacle.x + 10, obstacle.y + obstacle.h - 12, obstacle.w - 20, 6);
  } else {
    ctx.fillStyle = '#7a4a21';
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.w, obstacle.h);
    ctx.fillStyle = '#a06a35';
    const horizontal = obstacle.w > obstacle.h;
    const posts = horizontal ? Math.floor(obstacle.w / 30) : Math.floor(obstacle.h / 30);
    for (let i = 0; i <= posts; i += 1) {
      if (horizontal) ctx.fillRect(obstacle.x + i * 30, obstacle.y - 5, 8, obstacle.h + 10);
      else ctx.fillRect(obstacle.x - 5, obstacle.y + i * 30, obstacle.w + 10, 8);
    }
  }
}

function drawCorn(ctx, x, y, time) {
  const bob = Math.sin(time * 3 + x) * 3;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.rotate(0.5);
  ctx.fillStyle = '#f4c542';
  ctx.beginPath(); ctx.ellipse(0, 0, 10, 19, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9961e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-6, 12); ctx.moveTo(0, -16); ctx.lineTo(0, 16); ctx.moveTo(6, -12); ctx.lineTo(6, 12); ctx.stroke();
  ctx.fillStyle = '#7a9a3d';
  ctx.beginPath(); ctx.ellipse(-9, 14, 6, 12, 0.7, 0, Math.PI * 2); ctx.ellipse(9, 14, 6, 12, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawOven(ctx, oven, time) {
  ctx.fillStyle = '#4a2c17';
  ctx.fillRect(oven.x - 46, oven.y - 42, 92, 84);
  ctx.fillStyle = '#2b1a0c';
  ctx.fillRect(oven.x - 34, oven.y - 26, 68, 48);
  ctx.fillStyle = ovenFlameActive(oven, time) ? '#ff7a26' : '#7a3a14';
  ctx.beginPath(); ctx.ellipse(oven.x, oven.y + 2, 24, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('OVEN', oven.x, oven.y - 50);
  ctx.strokeStyle = '#8b98a5'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(oven.x - 30, oven.y + 30); ctx.lineTo(oven.x + 30, oven.y + 30); ctx.stroke();
  if (ovenWarns(oven, time)) {
    ctx.strokeStyle = 'rgba(255,122,38,0.8)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(oven.x, oven.y + 58, 58, 0, Math.PI * 2); ctx.stroke();
  }
  if (ovenFlameActive(oven, time)) {
    ctx.fillStyle = 'rgba(255,122,38,0.75)';
    ctx.beginPath(); ctx.ellipse(oven.x, oven.y + 62, 58, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd23e';
    for (let i = -2; i <= 2; i += 1) {
      const fx = oven.x + i * 20;
      ctx.beginPath();
      ctx.moveTo(fx - 8, oven.y + 76); ctx.lineTo(fx, oven.y + 34 + Math.sin(time * 14 + i) * 5); ctx.lineTo(fx + 8, oven.y + 76);
      ctx.closePath(); ctx.fill();
    }
  }
}

function drawKnifeShape(ctx, x, y, angle, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.fillStyle = PALETTE.steel;
  ctx.beginPath();
  ctx.moveTo(-4, -26); ctx.lineTo(10, -10); ctx.lineTo(6, 12); ctx.lineTo(-6, 12); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6d4420';
  ctx.fillRect(-4, 12, 9, 20);
  ctx.restore();
}

function drawKnifeTrap(ctx, trap) {
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath(); ctx.arc(trap.x, trap.y, 30, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5b3a24'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(trap.x, trap.y, 30, 0, Math.PI * 2); ctx.stroke();
  drawKnifeShape(ctx, trap.x + Math.cos(trap.angle) * 30, trap.y + Math.sin(trap.angle) * 30, trap.angle + Math.PI / 2, 1.15);
  drawKnifeShape(ctx, trap.x - Math.cos(trap.angle) * 30, trap.y - Math.sin(trap.angle) * 30, trap.angle - Math.PI / 2, 1.15);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('CARVING KNIVES', trap.x, trap.y + 52);
}

function drawFallingKnife(ctx, knife) {
  if (knife.warned > 0) {
    ctx.strokeStyle = 'rgba(255,60,40,0.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(knife.x, 656, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ff3c28';
    ctx.font = 'bold 22px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('!', knife.x, 664);
    return;
  }
  drawKnifeShape(ctx, knife.x, knife.y, Math.PI, 1.25);
}

function drawFarmerSight(ctx, farmer) {
  if (farmer.state !== 'chase' && farmer.state !== 'search') return;
  ctx.save();
  ctx.fillStyle = farmer.spotted ? 'rgba(255,60,40,0.18)' : 'rgba(255,210,62,0.14)';
  ctx.beginPath();
  ctx.moveTo(farmer.x, farmer.y);
  ctx.arc(farmer.x, farmer.y, 190, farmer.lookAngle - 0.55, farmer.lookAngle + 0.55);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawDashFeathers(ctx, turkey) {
  if (!turkey.feathers) return;
  for (const feather of turkey.feathers) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 0.85 - feather.age);
    ctx.translate(feather.x, feather.y);
    ctx.rotate(feather.age * 3 + feather.drift);
    ctx.fillStyle = '#f4c542';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function drawTurkey(ctx, turkey, time) {
  const bob = turkey.moving ? Math.sin(time * 16) * 2.4 : Math.sin(time * 3) * 1.2;
  drawDashFeathers(ctx, turkey);
  ctx.save();
  ctx.translate(turkey.x, turkey.y + bob);
  ctx.scale(turkey.facing * 1.32, 1.32);
  if (turkey.invulnerableTime > 0 && Math.floor(time * 10) % 2 === 0) ctx.globalAlpha = 0.45;
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 22, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
  const tailColors = ['#a63d2a', '#e07b2a', '#f4c542', '#7a9a3d', '#8a5a33'];
  for (let i = 0; i < 5; i += 1) {
    const angle = -0.9 + i * 0.42;
    ctx.save();
    ctx.translate(-14, -4);
    ctx.rotate(angle);
    ctx.fillStyle = tailColors[i];
    ctx.beginPath(); ctx.ellipse(-16, 0, 20, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath(); ctx.ellipse(0, 2, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a06a35';
  ctx.beginPath(); ctx.ellipse(3, 5, 16, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#6d4420';
  ctx.beginPath(); ctx.ellipse(-2, 2, 11, 7, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a6b8a';
  ctx.beginPath(); ctx.arc(20, -12, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath(); ctx.moveTo(28, -13); ctx.lineTo(38, -9); ctx.lineTo(28, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d93b2b';
  ctx.beginPath(); ctx.ellipse(25, -3, 4, 7, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(22, -15, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1d1208';
  ctx.beginPath(); ctx.arc(23, -15, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8a13a'; ctx.lineWidth = 3;
  const legSwing = turkey.moving ? Math.sin(time * 16) * 6 : 0;
  ctx.beginPath(); ctx.moveTo(-6, 16); ctx.lineTo(-6 + legSwing, 25); ctx.moveTo(8, 16); ctx.lineTo(8 - legSwing, 25); ctx.stroke();
  ctx.restore();
  if (turkey.hidden) {
    ctx.fillStyle = 'rgba(255,243,214,0.92)';
    ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('HIDDEN', turkey.x, turkey.y - 42);
  }
}

export function drawFarmer(ctx, farmer, time) {
  const bob = Math.sin(time * 9) * 1.6;
  ctx.save();
  ctx.translate(farmer.x, farmer.y + bob);
  ctx.scale(farmer.facing * 1.22, 1.22);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(0, 26, 22, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#33526e';
  ctx.fillRect(-11, 8, 9, 20);
  ctx.fillRect(3, 8, 9, 20);
  ctx.fillStyle = '#b23a2e';
  ctx.beginPath(); ctx.ellipse(0, -2, 17, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(2, -26, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4c542';
  ctx.beginPath(); ctx.ellipse(2, -34, 20, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-8, -44, 20, 11);
  ctx.fillStyle = '#1d1208';
  ctx.beginPath(); ctx.arc(6, -27, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a3a14'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(3, -19); ctx.lineTo(9, -20); ctx.stroke();
  ctx.strokeStyle = '#e8b98a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(12, -8); ctx.lineTo(24, 4 + Math.sin(time * 9) * 3); ctx.stroke();
  ctx.restore();
  if (farmer.spotted) {
    ctx.fillStyle = '#ff3c28';
    ctx.font = 'bold 30px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('!', farmer.x, farmer.y - 58);
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('SPOTTED', farmer.x, farmer.y - 76);
  } else if (farmer.state === 'search') {
    ctx.fillStyle = '#ffd23e';
    ctx.font = 'bold 24px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('?', farmer.x, farmer.y - 58);
  }
}
