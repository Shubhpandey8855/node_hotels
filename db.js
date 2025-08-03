/** @format */

const mongoose = require("mongoose");

const mongoURL = "mongodb://localhost:27017/hotelroom";

mongoose
  .connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log(" MongoDB connected");
  })
  .catch((err) => {
    console.log(" Connection error:", err);
  });

const db = mongoose.connection;

db.on("connected", () => {
  console.log(" MongoDB connected to mongo db server");
});

db.on("error", (err) => {
  console.error(" Connection error:", err);
});

db.on("disconnected", () => {
  console.log(" MongoDB disconnected");
});

module.exports = db;
