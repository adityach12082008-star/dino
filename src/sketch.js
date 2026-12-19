const r = require("raylib");

const running = function () {
  return !r.WindowShouldClose();
};

const SCREEN = {
  WIDTH: 1000,
  HEIGHT: 400,
  FPS: 60,
  targetFPS: 60,
};

const createGround = function (SCREEN) {
  const x = 0;
  const y = SCREEN.HEIGHT * 0.75;

  return {
    draw: function () {
      r.DrawRectangle(x, y, SCREEN.WIDTH, 1, r.BLACK);
    },
    getAbovePoint: function (height) {
      return y - height;
    },
  };
};

const createDino = function (SCREEN, ground) {
  const height = 32;
  const width = 32;
  const position = { x: SCREEN.WIDTH * 0.2, y: ground.getAbovePoint(height) };

  let isJumping = false;
  const jumpVelocity = { x: 0, y: -500 };
  const velocity = { x: 0, y: 0 };

  return {
    draw: function () {
      r.DrawRectangle(position.x, position.y, width, height, r.BLACK);
    },
    jump: function () {
      if (!isJumping) {
        velocity.y = jumpVelocity.y;
        isJumping = true;
      }
    },
    update: function (dt) {
      if (isJumping) {
        position.y += velocity.y * dt;
      }
    },
  };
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
