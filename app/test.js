// import { Engine } from 'json-rules-engine';
const { Engine } = require("json-rules-engine");

// eslint-disable-next-line
// console.log(Engine);

// employeesalary is the json rule generated from rule editor
// import employeesalary from '../rules/Employee-Salary.json';
const employeesalary = require('../rules/Employee-Salary.json');

const processEngine = (inputs, decisions) => {

  // Pass the decisions into Engine constructor
  const engine = new Engine(decisions);
  
 // Pass the inputs here
  return engine.run(inputs)
    .then(results => {
      // eslint-disable-next-line
      console.log(results.events);
      return results.events
    })
};

// Creating input parameter
const inputs = { designation: 'manager', experience: 14 };

// Pass the decisions property from employeesalary rule object
processEngine(inputs, employeesalary.decisions);