const r = require("raylib");

const createObstacles = function (ground, SCREEN) {
  const obstacles = [];

  obstacles.push(createObstacle(ground, SCREEN));

  return {
    draw: function () {
      for (const obstacle of obstacles) {
        obstacle.draw();
      }
    },

    update: function () {
      for (const obstacle of obstacles) {
        obstacle.update();
      }
    },
  };
};

const createObstacle = function (ground, SCREEN, gravity) {
  const width = r.GetRandomValue(10, 50);
  const height = r.GetRandomValue(30, 40);

  const gap = r.GetRandomValue(100, 150);
  let x = SCREEN.WIDTH + gap;
  let y = ground.getAbovePoint(height);

  return {
    draw: function () {
      r.DrawRectangle(x, y, width, height, r.RED);
    },
    update: function () {
      x -= 3;
    },
    isLeftScreen: function () {
      return x + width < 0;
    },
  };
};

module.exports = {
  createObstacles,
};
