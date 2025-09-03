const { function1 } = require("./test1.js");

let a = 1;
let b = 2;
let c = 3;

let output = function1(a, b, c); // output = nested1
let final_output = output(10);   // call nested1
console.log("final_output:", final_output);



// file:///f:/Programming/WebDev/Backend/Lab1/Exp2/importing.js:1
// import {nested1} from "./test1.js";
//         ^^^^^^^
// SyntaxError: Named export 'nested1' not found. The requested module './test1.js' is a CommonJS module, which may not support all module.exports as named exports.
// CommonJS modules can always be imported via the default export, for example using:

// import pkg from './test1.js';
// const {nested1} = pkg;

//     at ModuleJob._instantiate (node:internal/modules/esm/module_job:228:21)
//     at async ModuleJob.run (node:internal/modules/esm/module_job:335:5)
//     at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:647:26)
//     at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5







// file:///f:/Programming/WebDev/Backend/Lab1/Exp2/importing.js:1
// import {nested1} = require{'./test1.js'};
//
// SyntaxError: Unexpected token '='
//     at compileSourceTextModule (node:internal/modules/esm/utils:346:16)
//     at ModuleLoader.moduleStrategy (node:internal/modules/esm/translators:107:18)
//     at #translate (node:internal/modules/esm/loader:536:12)
//     at ModuleLoader.loadAndTranslate (node:internal/modules/esm/loader:583:27)
//     at async ModuleJob._link (node:internal/modules/esm/module_job:162:19)






// f:\Programming\WebDev\Backend\Lab1\Exp2\importing.js:1
// const {nested1} = require{'./test1.js'};
//                          ^
// SyntaxError: Unexpected token '{'





//module not found


// error cause test1 is CJS and omporting is ES6