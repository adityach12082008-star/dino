const r = require("raylib");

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

module.exports = { createGround };
