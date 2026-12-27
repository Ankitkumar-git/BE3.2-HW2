const express = require("express")
const app = express()

app.use(express.json())

const PORT = process.env.PORT || 3000

const movies = [
    { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },
    { id: 2, title: "The Godfather", director: "Francis Ford Coppola", year: 1972 },
]

const items = [
    { id: 1, itemName: "Spoon", color: "Silver", quantity: 8 },
    { id: 2, itemName: "Fork", color: "Silver", quantity: 8 },
]

// 1. Home route
app.get("/", (req, res) => {
    res.send("Express server.")
})

// 2. Add a movie
app.post("/movies", (req, res) => {
    const { id, title, director, year } = req.body || {}

    if (!id || !title || !director || !year) {
        return res.status(400).json({ error: "id, title, director and year are required." })
    }

    const newMovie = { id, title, director, year }
    movies.push(newMovie)
    res.status(201).json(newMovie)
})

// 3. Get all movies
app.get("/movies", (req, res) => {
    res.json(movies)
})

// 4. Add an item
app.post("/items", (req, res) => {
    const { id, itemName, color, quantity } = req.body || {}

    // quantity can be 0, so only check that it was sent
    if (!id || !itemName || !color || quantity === undefined) {
        return res.status(400).json({ error: "id, itemName, color and quantity are required." })
    }

    const newItem = { id, itemName, color, quantity }
    items.push(newItem)
    res.status(201).json(newItem)
})

// 5. Get all items
app.get("/items", (req, res) => {
    res.json(items)
})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
