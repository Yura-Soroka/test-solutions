function sort(data, condition) {
  const newData = [...data]

  for (let i = 0; i < newData.length; i++) {

    for (let j = 0; j < condition.length; j++) {

      for (let key in newData[i]) {
        if (key === condition[i]) {
          newData.sort((a,b) => a[key].localeCompare(b[key]))
        }
      }
    }
  }
  return newData
}

module.exports = {
  sort
}