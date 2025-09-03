const fs = require('fs');

const writableStream = fs.createWriteStream('output.txt');
writableStream.write('Hello, Node.js!', 'utf8');


writableStream.on('finish', () => {
    console.log('Data written successfully to output.txt');
});

writableStream.on('error', (err) => {
    console.error('Error writing file:', err.message);
});
