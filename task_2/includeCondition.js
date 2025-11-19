function includeCondition(data, conditions) {
  const result = [];

  for (let i = 0; i < data.length; i++) {
    let truth = true;

    for (let j = 0; j < conditions.length; j++) {
      // Вировистав AI для створення циклу
      for (let key in conditions[j]) {
        if (data[i][key] !== conditions[j][key]) {
          truth = false;
        }
      }
    }

    if (truth) {
      result.push(data[i]);
    }
  }
  return result;
}

module.exports = includeCondition
