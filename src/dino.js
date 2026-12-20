const r = require("raylib");

const isGrounded = function (position, minimumHeight) {
  return position >= minimumHeight;
};

const createDino = function (SCREEN, ground, gravity) {
  const height = 32;
  const width = 32;

  const jumpVelocity = { x: 0, y: -12 * SCREEN.GAME_FPS };
  const velocity = { x: 0, y: 0 };

  let x = SCREEN.WIDTH * 0.2;
  let y = ground.getAbovePoint(height);
  let isJumping = false;

  return {
    draw: function () {
      r.DrawRectangle(x, y, width, height, r.BLACK);
    },

    jump: function () {
      if (!isJumping) {
        velocity.x = jumpVelocity.x;
        velocity.y = jumpVelocity.y;

        isJumping = true;
      }
    },

    update: function (dt) {
      if (isJumping) {
        x += velocity.x * dt;
        y += velocity.y * dt;

        velocity.x += gravity.x * dt;
        velocity.y += gravity.y * dt;
      }

      const initialPosition = ground.getAbovePoint(height);

      if (isGrounded(y, initialPosition)) {
        velocity.y = 0;
        y = initialPosition;
        isJumping = false;
      }
    },
  };
};

module.exports = { createDino };
