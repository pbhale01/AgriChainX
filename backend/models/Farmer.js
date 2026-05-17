const mongoose = require("mongoose");

const farmerSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  crop: {
    type: String,
    required: true,
  },

  location: {
    type: String,
    required: true,
  },

});

module.exports = mongoose.model(
  "Farmer",
  farmerSchema
);