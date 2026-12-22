const r = require("raylib");

const createDino = function (SCREEN, ground, GAME_FPS) {
  const height = 32;
  const width = 32;

  const jumpVelocity = { x: 0, y: -12 * GAME_FPS };
  const velocity = { x: 0, y: 0 };

  let x = SCREEN.WIDTH * 0.2;
  let y = ground.getAbovePoint(height);
  let isJumping = false;

  return {
    draw: function () {
      r.DrawRectangle(x, y, width, height, r.BLACK);
    },

    initaliseJump: function () {
      if (!isJumping) {
        velocity.x = jumpVelocity.x;
        velocity.y = jumpVelocity.y;

        isJumping = true;
      }
    },

    update: function (dt, gravity) {
      if (isJumping) {
        x += velocity.x * dt;
        y += velocity.y * dt;

        velocity.x += gravity.x * dt;
        velocity.y += gravity.y * dt;
      }

      const initialPosition = ground.getAbovePoint(height);

      if (ground.isOnGround(y, height)) {
        velocity.y = 0;
        y = initialPosition;
        isJumping = false;
      }
    },

    getProperties: function () {
      return { x, y, width, height };
    },
  };
};

module.exports = { createDino };
