function asteroidCoord() {
  const coord = {
    x: Math.floor(Math.random() * 100),
    y: Math.floor(Math.random() * 100),
    z: Math.floor(Math.random() * 100)
  }
  return coord
}

module.exports = asteroidCoord