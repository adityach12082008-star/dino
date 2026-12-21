const r = require("raylib");

const createObstacles = function (ground, SCREEN) {
  const obstacles = [];
  obstacles.push(createObstacle(ground, SCREEN.WIDTH));

  const canSpawnNext = function () {
    const { x, width, gap } = obstacles.at(-1).getProperties();

    return x + width < SCREEN.WIDTH - gap;
  };

  return {
    draw: function () {
      for (const obstacle of obstacles) {
        obstacle.draw();
      }
    },

    getObstacles: function () {
      return obstacles;
    },

    update: function () {
      for (const obstacle of obstacles) {
        obstacle.update();
      }

      if (canSpawnNext()) {
        obstacles.push(createObstacle(ground, SCREEN.WIDTH));
      }

      if (obstacles[0].hasLeftScreen()) {
        obstacles.shift();
      }
    },
  };
};

const createObstacle = function (ground, SCREEN_WIDTH) {
  const width = r.GetRandomValue(10, 50);
  const height = r.GetRandomValue(30, 40);

  const velocity = { x: -2, y: 0 };
  const gap = r.GetRandomValue(100, 225);

  let x = SCREEN_WIDTH + gap;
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

    getProperties: function () {
      return { x, y, width, height, gap };
    },
  };
};

module.exports = {
  createObstacles,
};
