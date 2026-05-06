const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const movieRoutes = require("./routes/movieRoutes")

const app = express()

connectDB()

app.use(cors())
app.use(express.json())
app.use(express.static("public"))

app.use("/api/movies", movieRoutes)

app.listen(3000)