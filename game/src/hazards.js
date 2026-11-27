// Hazards: oven flame bursts, spinning carving knives, falling knives.
export function ovenFlameActive(oven, time) {
  const cycle = (time + oven.phase) % 3.2;
  return cycle > 1.7 && cycle < 2.7;
}

export function ovenWarns(oven, time) {
  const cycle = (time + oven.phase) % 3.2;
  return cycle > 1.15 && cycle <= 1.7;
}

export function updateHazards(stage, time, dt, random) {
  for (const trap of stage.knifeTraps) {
    trap.angle += dt * 2.6;
  }
  if (stage.index === 1) {
    stage.knifeTimer = (stage.knifeTimer || 0) - dt;
    if (stage.knifeTimer <= 0) {
      stage.knifeTimer = 1.5;
      stage.fallingKnives.push({
        x: 140 + random() * 1000,
        y: 92,
        speed: 330,
        warned: 0.55,
      });
    }
  }
  for (const knife of stage.fallingKnives) {
    if (knife.warned > 0) knife.warned -= dt;
    else knife.y += knife.speed * dt;
  }
  stage.fallingKnives = stage.fallingKnives.filter((knife) => knife.y < 700);
}

export function hazardHitsTurkey(stage, turkey, time) {
  for (const oven of stage.ovens) {
    if (ovenFlameActive(oven, time) && Math.hypot(turkey.x - oven.x, turkey.y - (oven.y + 58)) < 58) {
      return 'oven';
    }
  }
  for (const trap of stage.knifeTraps) {
    if (Math.hypot(turkey.x - trap.x, turkey.y - trap.y) < 46) return 'knife';
  }
  for (const knife of stage.fallingKnives) {
    if (knife.warned <= 0 && Math.abs(turkey.x - knife.x) < 22 && Math.abs(turkey.y - knife.y) < 30) {
      return 'knife';
    }
  }
  return null;
}
