const fs = require("fs");

//Check if data.txt exists
if (fs.existsSync("data.txt")) {
  //Create a readable stream
  const readableStream = fs.createReadStream("data.txt", "utf8");

  // Step 3: Read chunks of data
  readableStream.on("data", (chunk) => {
    console.log(chunk);
  });

  // Step 4: When done reading
  readableStream.on("end", () => {
    console.log("Finished reading the file.");
  });

  // Step 5: Handle errors
  readableStream.on("error", (err) => {
    console.error("Error while reading:", err.message);
  });
} else {
  console.error("File not found!");
}
