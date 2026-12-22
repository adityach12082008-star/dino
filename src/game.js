const r = require("raylib");
const { createDino } = require("./dino.js");
const { createGround } = require("./ground.js");
const { createObstacles } = require("./obstacles.js");

const createGame = function (SCREEN) {
  const GAME_FPS = 60;
  const gravity = { x: 0, y: 0.6 * GAME_FPS ** 2 };

  const ground = createGround(SCREEN);
  const dino = createDino(SCREEN, ground, GAME_FPS);
  const obstacles = createObstacles(SCREEN, ground, GAME_FPS);

  let hasCollided = false;

  return {
    draw: function () {
      ground.draw();
      dino.draw();
      obstacles.draw();
    },

    update: function () {
      const dt = r.GetFrameTime();

      if (r.IsKeyPressed(r.KEY_SPACE)) {
        dino.initaliseJump();
      }

      dino.update(dt, gravity);
      obstacles.update(dt, gravity);

      hasCollided = obstacles
        .getObstacles()
        .some((obstacle) => r.CheckCollisionRecs(dino.getProperties(), obstacle.getProperties()));
    },

    isOver: function () {
      return hasCollided;
    },
  };
};

module.exports = { createGame };
