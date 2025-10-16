const express = require("express");
const app=express();
const port = 3000;
const mongoose = require("mongoose");
require("dotenv").config();
const bookRouter = require("./routes/books.routes");

app.use(express.json());
app.use("/books", bookRouter);




app.listen(3000, () => {
  console.log(`Server is running on Port ${port}`);
});

const connectionString = process.env.CONNECT_STRING;

mongoose
  .connect(connectionString)
  .then(() => console.log("Connected to Mongo DB ^_^"))
  .catch((error) => console.log(error));
