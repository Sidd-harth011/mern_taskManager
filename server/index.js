const express = require("express");
const app = express(); // declare app

// Define a route
app.get('/', (req, res) => {
    console.log("Server received a request");
    res.send("Server is running!"); // send response to client
});

// Start the server
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
