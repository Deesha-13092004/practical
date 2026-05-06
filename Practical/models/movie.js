const mongoose = require("mongoose")

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  director: { type: String, required: true, unique: true },
  author: {String}
  genre: {String}
  rating: { type: Number, min: 0, max: 10 },
  duration: { type: Number, default: minutes },
  releasedYear: type: {Number}
  language : {type: string , default :'English'}
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("movie", movieSchema)