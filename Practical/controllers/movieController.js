const movies = require("../models/movies")

exports.getAllmovies = async (req, res) => {
  const movies = await movies.find()
  res.json(movies)
}

exports.createmovie = async (req, res) => {
  try {
    const movies = await movies.create(req.body)
    res.json(movies)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
}

exports.getmovieById = async (req, res) => {
  const movie = await movie.findById(req.params.id)
  res.json(movie)
}

exports.updatemovie = async (req, res) => {
  const movie = await movie.findByIdAndUpdate(req.params.id, req.body, { new: true })
  res.json(movie)
}

exports.deletemovie = async (req, res) => {
  await movie.findByIdAndDelete(req.params.id)
  res.json({ message: "Deleted" })
}