const { addUnits, UNITS } = require("./add.js"); // Використав AI для правильного імпорту

function convertDistanceUnits(data) {
  const setData = {
    'unit': data.convertTo,
    'value': 0
  }

  if (typeof(data.distance.unit) !== 'string' || typeof(data.distance.value) !== 'number' || typeof(data.convertTo) !== 'string') {
    return {error: 'Ви ввели не валідне значення'}
  }

  if (Object.keys(UNITS).includes(data.distance.unit) && Object.keys(UNITS).includes(data.convertTo)) {
    setData.value = Math.round((data.distance.value / UNITS[data.distance.unit] * UNITS[data.convertTo]) * 100 ) / 100 
  }

  else {
    return {error: 'Ви ввели не існуючий unit'}
  }

  return setData
}

module.exports = {
  convertDistanceUnits,
};
