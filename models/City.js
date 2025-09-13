const mongoose = require("mongoose");

const citySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true, // url ke liye e.g. "agra", "mumbai"
  },
  touristPlaces: [
    {
      type: String, // e.g. "Taj Mahal"
    },
  ],
  packages: [
    {
      title: String,
      price: Number,
      description: String,
    },
  ],
});

module.exports = mongoose.model("City", citySchema);
