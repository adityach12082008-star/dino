const r = require("raylib");

const createDino = function (SCREEN, ground) {
  const height = 32;
  const width = 32;
  const position = { x: SCREEN.WIDTH * 0.2, y: ground.getAbovePoint(height) };

  let isJumping = false;
  const jumpVelocity = { x: 0, y: -600 };
  const velocity = { x: 0, y: 0 };
  const gravity = 2160;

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
        velocity.y += gravity * dt;
      }
    },
  };
};

module.exports = { createDino };
