const r = require("raylib");
const { createGame } = require("./game");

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

  const game = createGame(SCREEN);

  return { game };
};

const update = function (w) {
  const { game } = w;

  if (game.isGameOver()) {
    return;
  }

  game.update();
};

const draw = function (w) {
  const { game } = w;

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  game.draw();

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
