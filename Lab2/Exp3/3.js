const fs = require('fs');

const readableStream = fs.createReadStream('input.txt');
const writableStream = fs.createWriteStream('output.txt');

readableStream.pipe(writableStream);

writableStream.on('finish', () => {
    console.log('Data piped from input.txt to output.txt successfully.');
});

readableStream.on('error', (err) => {
    console.error('Error reading file:', err.message);
});

writableStream.on('error', (err) => {
    console.error('Error writing file:', err.message);
});
