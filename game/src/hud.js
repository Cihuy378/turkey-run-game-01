// Heads-up display: score, distance, lives, stage and dash meter.
import { PALETTE, VIEW_WIDTH } from './config.js';

export function drawHud(ctx, game) {
  ctx.fillStyle = 'rgba(43,26,12,0.88)';
  ctx.fillRect(0, 0, VIEW_WIDTH, 78);
  ctx.fillStyle = PALETTE.pumpkin;
  ctx.fillRect(0, 78, VIEW_WIDTH, 4);

  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 25px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('GOBBLE DASH', 24, 30);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#f4c98b';
  ctx.fillText(game.stage.name, 24, 58);

  drawHudStat(ctx, 330, 'SCORE', String(game.score));
  drawHudStat(ctx, 520, 'DISTANCE', `${Math.floor(game.turkey.distanceMetres)} m`);
  drawHudStat(ctx, 730, 'CORN', `${game.stageCornCollected}/${game.stage.corn.length}`);

  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#f4c98b';
  ctx.fillText('LIVES', 920, 24);
  for (let i = 0; i < 3; i += 1) {
    drawLifeFeather(ctx, 930 + i * 34, 54, i < game.lives);
  }

  ctx.fillText('DASH', 1050, 24);
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 2;
  ctx.strokeRect(1050, 42, 150, 16);
  const dashReady = game.turkey.dashCooldown <= 0 ? 1 : 1 - game.turkey.dashCooldown / 1.15;
  ctx.fillStyle = dashReady >= 1 ? '#8fd14f' : PALETTE.pumpkin;
  ctx.fillRect(1052, 44, 146 * Math.max(0, Math.min(1, dashReady)), 12);
}

function drawHudStat(ctx, x, label, value) {
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#f4c98b';
  ctx.fillText(label, x, 24);
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillStyle = PALETTE.cream;
  ctx.fillText(value, x, 54);
}

function drawLifeFeather(ctx, x, y, alive) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.5);
  ctx.fillStyle = alive ? '#e07b2a' : 'rgba(255,243,214,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = alive ? '#8a4b16' : 'rgba(255,243,214,0.35)';
  ctx.beginPath();
  ctx.moveTo(0, -13);
  ctx.lineTo(0, 15);
  ctx.stroke();
  ctx.restore();
}
