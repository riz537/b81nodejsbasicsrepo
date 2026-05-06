const mathsbasics = require('./basicmaths');
const lodash = require('lodash');
const cow = require('cowsay');
const csv = require('csvtojson');

csv()
    .fromFile('./employees.csv')
    .then((jsonObj) => {
        console.log(jsonObj);
    });
let aNumers = [23, 23, 55, 54, 4, 4, 4, 555, 6, 6, 6, 67, 5, 6, 6];

console.log("Mean is " + lodash.uniq(aNumers));

console.log(cow.say({
    text: "Hey I am learning node js , what about u?",
    e: "^^",
    T: "U ",
    f: "turtle"
}));

// var sum = mathsbasics.add(3,4);

// console.log(sum);

// var subtract = mathsbasics.subract(7,4);

// console.log(subtract);

// var multipy = mathsbasics.multipy(7,4);

// console.log(multipy);

// var division = mathsbasics.division(7,4);

// console.log(division);




