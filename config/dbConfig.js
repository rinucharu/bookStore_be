const mongoose = require("mongoose");

const connectionString = process.env.connectionString;

mongoose
  .connect(connectionString)
  .then((res) => {
    console.log("Successfully connectd to mongoDB");
  })
  .catch((err) => {
    console.log(err);
  });
