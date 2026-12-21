const r = require("raylib");
const { createDino } = require("./dino.js");
const { createGround } = require("./ground.js");
const { createObstacles } = require("./obstacles.js");

const createGame = function (SCREEN) {
  const gravity = { x: 0, y: 0.6 * SCREEN.GAME_FPS ** 2 };

  const ground = createGround(SCREEN);
  const dino = createDino(SCREEN, ground, gravity);
  const obstacles = createObstacles(ground, SCREEN, gravity);

  let hasCollided = false;

  return {
    draw: function () {
      ground.draw();
      dino.draw();
      obstacles.draw();
    },

    update: function () {
      if (r.IsKeyPressed(r.KEY_SPACE)) dino.jump();

      dino.update(r.GetFrameTime());
      obstacles.update();

      hasCollided = obstacles
        .getObstacles()
        .some((obstacle) => r.CheckCollisionRecs(dino.getProperties(), obstacle.getProperties()));
      console.log(hasCollided);
    },

    isGameOver: function () {
      return hasCollided;
    },
  };
};

module.exports = { createGame };
