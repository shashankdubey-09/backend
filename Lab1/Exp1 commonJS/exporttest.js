const {testing} = require('./test1');




const test2 = (input) => {

    let m = input;

    console.log(m);
}

const input = testing(5, 10);
const result = test2(input);
console.log(result);