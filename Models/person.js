/** @format */

const mongoose = require("mongoose");

// Person schema banao
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: Number,
  work: {
    type: String,
    enum: ["chef", "waiter", "manager"],
    required: true,
  },

  mobile: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  address: String,
  salary: {
    type: Number,
    required: true,
  },
});

const Person = mongoose.model("person", personSchema);
module.exports = Person;
