const r = require("raylib");

const isGrounded = function (position, minimumHeight) {
  return position >= minimumHeight;
};

const createDino = function (SCREEN, ground, gravity) {
  const height = 32;
  const width = 32;
  const position = { x: SCREEN.WIDTH * 0.2, y: ground.getAbovePoint(height) };

  let isJumping = false;
  const jumpVelocity = { x: 0, y: -12 * SCREEN.GAME_FPS };
  const velocity = { x: 0, y: 0 };

  return {
    draw: function () {
      r.DrawRectangle(position.x, position.y, width, height, r.BLACK);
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
        position.x += velocity.x * dt;
        position.y += velocity.y * dt;

        velocity.x += gravity.x * dt;
        velocity.y += gravity.y * dt;
      }

      const initialPosition = ground.getAbovePoint(height);

      if (isGrounded(position.y, initialPosition)) {
        velocity.y = 0;
        position.y = initialPosition;
        isJumping = false;
      }
    },
  };
};

module.exports = { createDino };
