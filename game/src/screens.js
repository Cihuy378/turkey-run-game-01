// Title, pause and end screens drawn over the game world.
import { PALETTE, VIEW_HEIGHT, VIEW_WIDTH } from './config.js';
import { drawFarmer, drawTurkey } from './render-farm.js';

export const START_BUTTON = { x: 490, y: 520, w: 300, h: 64 };
export const RESTART_BUTTON = { x: 490, y: 540, w: 300, h: 64 };

export function drawTitleScreen(ctx, game) {
  ctx.fillStyle = 'rgba(29,18,8,0.62)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4c542';
  ctx.font = 'bold 84px Georgia, serif';
  ctx.fillText('GOBBLE DASH', VIEW_WIDTH / 2, 170);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('The Great Thanksgiving Escape', VIEW_WIDTH / 2, 220);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Outrun the farmer, dodge the oven and the carving knives,', VIEW_WIDTH / 2, 272);
  ctx.fillText('grab the corn and reach the EXIT gate.', VIEW_WIDTH / 2, 302);

  const demoTurkey = { x: 500, y: 405, facing: 1, moving: true, hidden: false, invulnerableTime: 0 };
  const demoFarmer = { x: 760, y: 400, facing: -1, spotted: true, state: 'chase', lookAngle: Math.PI };
  drawTurkey(ctx, demoTurkey, game.time);
  drawFarmer(ctx, demoFarmer, game.time);

  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#f4c98b';
  ctx.fillText('WASD / arrows to run · SHIFT to dash · hide in bushes · P pauses', VIEW_WIDTH / 2, 482);
  ctx.fillText('Hold the mouse to steer toward the pointer.', VIEW_WIDTH / 2, 508);
  drawButton(ctx, START_BUTTON, 'START ESCAPE');
}

export function drawEndScreen(ctx, game) {
  ctx.fillStyle = 'rgba(29,18,8,0.7)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.textAlign = 'center';
  if (game.outcome === 'escaped') {
    ctx.fillStyle = '#8fd14f';
    ctx.font = 'bold 76px Georgia, serif';
    ctx.fillText('ESCAPED!', VIEW_WIDTH / 2, 190);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '24px Georgia, serif';
    ctx.fillText('The turkey slipped the farm and the kitchen. Dinner is cancelled.', VIEW_WIDTH / 2, 242);
  } else {
    ctx.fillStyle = '#ff7a5c';
    ctx.font = 'bold 76px Georgia, serif';
    ctx.fillText('CAUGHT!', VIEW_WIDTH / 2, 190);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = '24px Georgia, serif';
    ctx.fillText('The farmer wins this round. The turkey demands a rematch.', VIEW_WIDTH / 2, 242);
  }
  const demoTurkey = { x: 640, y: 360, facing: 1, moving: game.outcome === 'escaped', hidden: false, invulnerableTime: 0 };
  drawTurkey(ctx, demoTurkey, game.time);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillStyle = PALETTE.cream;
  ctx.fillText(`Final score ${game.score} · Distance ${Math.floor(game.turkey.distanceMetres)} m · Corn ${game.cornCollected}`, VIEW_WIDTH / 2, 478);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#f4c98b';
  ctx.fillText(`Best score ${game.bestScore}`, VIEW_WIDTH / 2, 510);
  drawButton(ctx, RESTART_BUTTON, 'RUN AGAIN');
}

export function drawPauseScreen(ctx) {
  ctx.fillStyle = 'rgba(29,18,8,0.55)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('PAUSED', VIEW_WIDTH / 2, 340);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Press P or SPACE to keep running', VIEW_WIDTH / 2, 386);
}

function drawButton(ctx, button, label) {
  ctx.fillStyle = PALETTE.pumpkin;
  ctx.beginPath();
  ctx.roundRect(button.x, button.y, button.w, button.h, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#2b1a0c';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, button.x + button.w / 2, button.y + button.h / 2 + 9);
}

export function pointInButton(button, x, y) {
  return x >= button.x && x <= button.x + button.w && y >= button.y && y <= button.y + button.h;
}
