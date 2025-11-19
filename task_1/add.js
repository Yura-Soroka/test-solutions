const UNITS = require("./units.js"); // Використав AI для правильного імпорту

function addUnits(unit, value) {
  if (typeof(unit) !== 'string' || typeof(value) !== 'number') {
    return {error: 'Не валідні дані'}
  }

  UNITS[unit] = value

  return UNITS
}





module.exports = {
  addUnits,
  UNITS
};