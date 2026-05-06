const express = require("express")
const router = express.Router()
const {
  getAllmovies,
  createmovie,
  getmovieById,
  updatemovie,
  deletemovie
} = require("../controllers/movieController")

router.get("/", getAllmovies)
router.post("/", createmovie)
router.get("/:id", getmovieById)
router.put("/:id", updatemovie)
router.delete("/:id", deletemovie)

module.exports = router