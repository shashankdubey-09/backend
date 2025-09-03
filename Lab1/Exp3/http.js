//http -modeule which is inbuilt in nodejs

const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' }); //The Content-Type header is an instruction for the browser. 'text/html' means treat this as a webpage and render the tags. 'text/plain' means treat this as a simple text file and show everything exactly as it is


  res.write('<h1>Hello</h1>');
  res.write('<p>Hiiiiiiii</p>');


  res.end();//tells the browser that the communictn is complete
});

const port = 3000;
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});



//   res.writeHead(, { 'Content-Type': 'text/html' }); //The Content-Type header is an instruction for the browser. 'text/html' means treat this as a webpage and render the tags. 'text/plain' means treat this as a simple text file and show everything exactly as it is
//                 ^

// SyntaxError: Unexpected token ','
//     at wrapSafe (node:internal/modules/cjs/loader:1620:18)
//     at Module._compile (node:internal/modules/cjs/loader:1662:20)
//     at Object..js (node:internal/modules/cjs/loader:1820:10)
//     at Module.load (node:internal/modules/cjs/loader:1423:32)
//     at Function._load (node:internal/modules/cjs/loader:1246:12)
//     at TracingChannel.traceSync (node:diagnostics_channel:322:14)
//     at wrapModuleLoad (node:internal/modules/cjs/loader:235:24)
//     at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:171:5)
//     at node:internal/main/run_main_module:36:49