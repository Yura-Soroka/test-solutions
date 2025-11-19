const  includeCondition  = require("./includeCondition.js")
const  sort = require("./sort.js")

const rules = {
  include: includeCondition,
  sort_by: sort,
}


function filterData(data, conditions) {
 let newData = [...data];

  for (let key in conditions) {
    if (rules[key]) {
      newData = rules[key](newData, conditions[key]);
    }
  }

  return {result: newData};
}



module.exports = {
  filterData,
};
