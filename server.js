const express = require('express');
const movieRoutes = require("./router/router"); // CommonJS import
const connectDB = require('./lib/db');
const app = express();
const PORT = 3000;

// Connect MongoDB

connectDB()


app.use(express.json()); // Middleware to parse JSON bodies

app.get("/", (req, res) => {
  res.send({ Message: "Welcome to movie api " });
});

// Use movie routes
app.use('/movies', movieRoutes);

app.listen(PORT, () => console.log({ message: "Server is running", PORT }));