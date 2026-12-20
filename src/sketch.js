const r = require("raylib");
const { createDino } = require("./dino.js");
const { createGround } = require("./ground.js");
const { createObstacles } = require("./obstacles.js");

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const SCREEN = {
    WIDTH: 1000,
    HEIGHT: 400,
    FPS: 120,
    GAME_FPS: 60,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(SCREEN.WIDTH, SCREEN.HEIGHT, "DINO");
  r.SetTargetFPS(SCREEN.FPS);

  const gravity = { x: 0, y: 0.6 * SCREEN.GAME_FPS ** 2 };
  const ground = createGround(SCREEN);
  const dino = createDino(SCREEN, ground, gravity);
  const obstacles = createObstacles(ground, SCREEN, gravity);

  return { ground, dino, obstacles };
};

const update = function (w) {
  const { dino, obstacles } = w;
  if (r.IsKeyPressed(r.KEY_SPACE)) dino.jump();

  dino.update(r.GetFrameTime());
  obstacles.update();
};

const draw = function (w) {
  const { ground, dino, obstacles } = w;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  ground.draw();
  dino.draw();
  obstacles.draw();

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
