// npm

// dependency/ package/ module
// local dependency - use it only in this particular project
// npm i <packageName>

// global dependency = use it in any project
// npm install -g <packageName> 

// package.json - manifest file (stores important info about project/package)
// manual approach (create package.json in the root, create properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)

const _ = require('lodash');

const arr = [1, [2, [3, [4]]]];
const new_arr = _.flattenDeep(arr);

console.log(new_arr);