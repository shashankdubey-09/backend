const fs = require("fs");

fs.readFile("myfile.txt", "utf8", (err, data) => {
  if (err) {
    console.log("Could not read the file or file does not exist!");
    return;
  }

  console.log("File contents:");
  console.log(data);
});

// Could not read the file or file does not exist!
// because the file was not present in the specified directory, F:\Programming






// simply called readfile on the text file
// node:internal/errors:540
//       throw error;
//       ^

// TypeError [ERR_INVALID_ARG_TYPE]: The "cb" argument must be of type function. Received undefined
//     at Object.readFile (node:fs:364:3)
//     at Object.<anonymous> (f:\Programming\WebDev\Backend\Lab1\Exp4\reader.js:13:17)
//     at Module._compile (node:internal/modules/cjs/loader:1688:14)
//     at Object..js (node:internal/modules/cjs/loader:1820:10)
//     at Module.load (node:internal/modules/cjs/loader:1423:32)
//     at Function._load (node:internal/modules/cjs/loader:1246:12)
//     at TracingChannel.traceSync (node:diagnostics_channel:322:14)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
//     at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
//     at node:internal/main/run_main_module:36:49 {
//   code: 'ERR_INVALID_ARG_TYPE'
// }
