const r = require("raylib");

const createObstacles = function (SCREEN, ground, GAME_FPS) {
  const obstacles = [];
  obstacles.push(createObstacle(ground, SCREEN.WIDTH, GAME_FPS));

  const canSpawnNext = function () {
    const { x, width, gap } = obstacles.at(-1).getProperties();

    return x + width < SCREEN.WIDTH - gap;
  };

  return {
    draw: function () {
      obstacles.forEach((obstacle) => obstacle.draw());
    },

    update: function (dt, gravity) {
      obstacles.forEach((obstacle) => obstacle.update(dt, gravity));

      if (canSpawnNext()) {
        obstacles.push(createObstacle(ground, SCREEN.WIDTH, GAME_FPS));
      }

      if (obstacles[0].hasLeftScreen()) {
        obstacles.shift();
      }
    },

    getObstacles: function () {
      return obstacles;
    },
  };
};

const createObstacle = function (ground, SCREEN_WIDTH, GAME_FPS) {
  const width = r.GetRandomValue(10, 50);
  const height = r.GetRandomValue(30, 40);

  const velocity = { x: -6 * GAME_FPS, y: 0 };
  const gap = r.GetRandomValue(100, 225);

  let x = SCREEN_WIDTH + gap;
  let y = ground.getAbovePoint(height);

  return {
    draw: function () {
      r.DrawRectangle(x, y, width, height, r.RED);
    },

    update: function (dt, gravity) {
      x += velocity.x * dt;
      y += velocity.y * dt;

      velocity.x -= gravity.x * dt;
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
