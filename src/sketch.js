const r = require("raylib");
const { createDino } = require("./dino.js");
const { createGround } = require("./ground.js");

const running = function () {
  return !r.WindowShouldClose();
};

const SCREEN = {
  WIDTH: 1000,
  HEIGHT: 400,
  FPS: 60,
  targetFPS: 60,
};

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "DINO");
  r.SetTargetFPS(SCREEN.FPS);

  const ground = createGround(SCREEN);
  const dino = createDino(SCREEN, ground);

  return { ground, dino };
};

const update = function (w) {
  const { dino } = w;
  if (r.IsKeyPressed(r.KEY_SPACE)) dino.jump();

  dino.update(r.GetFrameTime());
};

const draw = function (w) {
  const { ground, dino } = w;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  ground.draw();
  dino.draw();

  r.EndDrawing();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
