// Deterministic screenshot scenes selected with ?shot=<scene>&seed=<n>.
export function readShotRequest() {
  const params = new URLSearchParams(window.location.search);
  const scene = params.get('shot');
  if (!scene) return null;
  return { scene, seed: Number(params.get('seed') || 1) };
}

export function arrangeShotScene(game, scene) {
  game.time = 2.35;
  if (scene === 'title') {
    game.mode = 'title';
    placeActors(game, 430, 430, 820, 420);
    return;
  }
  if (scene === 'end') {
    game.loadStage(1);
    game.mode = 'ended';
    game.outcome = 'escaped';
    game.score = 2480;
    game.bestScore = 2480;
    game.cornCollected = 6;
    game.stageCornCollected = 3;
    game.turkey.distanceMetres = 412;
    placeActors(game, 640, 360, 1050, 180);
    return;
  }
  game.mode = 'playing';
  if (scene === 'kitchen') {
    game.loadStage(1);
    game.score = 1710;
    game.cornCollected = 5;
    game.stageCornCollected = 2;
    game.lives = 2;
    game.turkey.distanceMetres = 286;
    placeActors(game, 600, 548, 800, 532);
    game.farmer.state = 'chase';
    game.farmer.spotted = true;
    game.farmer.lookAngle = Math.atan2(548 - 532, 600 - 800);
    game.turkey.facing = -1;
    game.stage.fallingKnives = [
      { x: 470, y: 300, speed: 330, warned: 0 },
      { x: 900, y: 210, speed: 330, warned: 0.4 },
    ];
    game.stage.knifeTraps[0].angle = 0.8;
    return;
  }
  // Default play scene: the farmyard cover frame.
  game.loadStage(0);
  game.score = 860;
  game.cornCollected = 1;
  game.stageCornCollected = 1;
  game.lives = 3;
  game.turkey.distanceMetres = 148;
  placeActors(game, 448, 562, 732, 388);
  game.farmer.state = 'chase';
  game.farmer.spotted = true;
  game.farmer.lookAngle = Math.atan2(562 - 388, 448 - 732);
  game.turkey.facing = -1;
  game.turkey.feathers = [
    { x: 486, y: 566, drift: 1, age: 0.08 },
    { x: 508, y: 574, drift: -1, age: 0.2 },
    { x: 530, y: 580, drift: 2, age: 0.32 },
  ];
  game.stage.knifeTraps[0].angle = 0.5;
  game.stage.ovens[0].phase = -0.4;
}

function placeActors(game, turkeyX, turkeyY, farmerX, farmerY) {
  game.turkey.x = turkeyX;
  game.turkey.y = turkeyY;
  game.turkey.moving = true;
  game.farmer.x = farmerX;
  game.farmer.y = farmerY;
}
