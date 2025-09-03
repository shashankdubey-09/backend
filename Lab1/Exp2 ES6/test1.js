function function1(a, b, c) {
  let d = a + b * c;
  console.log("d in function1:", d);

  function nested1(x) {
    x++;
    console.log("inside nested1:", x);
    return x;
  }

  return nested1; // return the function itself
}

module.exports = { function1 };




// error 1

// f:\Programming\WebDev\Backend\Lab1\Exp2\test1.js:8
//   nested1(d){
//             ^

// SyntaxError: Unexpected token '{'
//     at wrapSafe (node:internal/modules/cjs/loader:1620:18)
//     at Module._compile (node:internal/modules/cjs/loader:1662:20)
//     at Object..js (node:internal/modules/cjs/loader:1820:10)
//     at Module.load (node:internal/modules/cjs/loader:1423:32)
//     at Function._load (node:internal/modules/cjs/loader:1246:12)
//     at TracingChannel.traceSync (node:diagnostics_channel:322:14)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
//     at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
//     at node:internal/main/run_main_module:36:49





// let final_output = nested1(output);
//                    ^
// ReferenceError: nested1 is not defined
//     at Object.<anonymous> (f:\Programming\WebDev\Backend\Lab1\Exp2 ES6\test1.js:17:20)
//     at Module._compile (node:internal/modules/cjs/loader:1688:14)
//     at Object..js (node:internal/modules/cjs/loader:1820:10)
//     at Module.load (node:internal/modules/cjs/loader:1423:32)
//     at Function._load (node:internal/modules/cjs/loader:1246:12)
//     at TracingChannel.traceSync (node:diagnostics_channel:322:14)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
//     at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
//     at node:internal/main/run_main_module:36:49



//had to use CJS becuse ES6 did not work