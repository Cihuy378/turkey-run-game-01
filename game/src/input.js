// Keyboard and pointer state, sampled once per frame by the game loop.
export function createInput(canvas) {
  const input = {
    keys: new Set(),
    pointerDown: false,
    pointerX: 0,
    pointerY: 0,
    pressedThisFrame: new Set(),
    clickedThisFrame: false,
  };

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    if (!input.keys.has(key)) input.pressedThisFrame.add(key);
    input.keys.add(key);
  });
  window.addEventListener('keyup', (event) => {
    input.keys.delete(event.key.toLowerCase());
  });

  function trackPointer(event) {
    const rect = canvas.getBoundingClientRect();
    input.pointerX = ((event.clientX - rect.left) / rect.width) * 1280;
    input.pointerY = ((event.clientY - rect.top) / rect.height) * 720;
  }
  canvas.addEventListener('pointerdown', (event) => {
    trackPointer(event);
    input.pointerDown = true;
    input.clickedThisFrame = true;
  });
  canvas.addEventListener('pointermove', trackPointer);
  window.addEventListener('pointerup', () => {
    input.pointerDown = false;
  });
  return input;
}

export function readMoveVector(input) {
  let x = 0;
  let y = 0;
  if (input.keys.has('a') || input.keys.has('arrowleft')) x -= 1;
  if (input.keys.has('d') || input.keys.has('arrowright')) x += 1;
  if (input.keys.has('w') || input.keys.has('arrowup')) y -= 1;
  if (input.keys.has('s') || input.keys.has('arrowdown')) y += 1;
  const length = Math.hypot(x, y);
  if (length > 0) return { x: x / length, y: y / length, active: true };
  return { x: 0, y: 0, active: false };
}

export function endInputFrame(input) {
  input.pressedThisFrame.clear();
  input.clickedThisFrame = false;
}
