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
      if (obstacles.at(-1).getX() < SCREEN.WIDTH - obstacles.at(-1).getGap()) {
        obstacles.push(createObstacle(ground, SCREEN));
      }
    },
  };
};

const createObstacle = function (ground, SCREEN, gravity) {
  const width = r.GetRandomValue(10, 50);
  const height = r.GetRandomValue(30, 40);

  const velocity = { x: -2, y: 0 };
  const gap = r.GetRandomValue(100, 150);

  let x = SCREEN.WIDTH + gap;
  let y = ground.getAbovePoint(height);

  return {
    draw: function () {
      r.DrawRectangle(x, y, width, height, r.RED);
    },

    update: function () {
      x += velocity.x;
      y += velocity.y;
    },

    hasLeftScreen: function () {
      return x + width < 0;
    },

    getX: function () {
      return x;
    },

    getGap: function () {
      return gap;
    },
  };
};

module.exports = {
  createObstacles,
};
