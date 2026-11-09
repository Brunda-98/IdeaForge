// Import required packages
const pool = require("./db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// First API route
app.get("/", (req, res) => {
    res.send("Welcome to IdeaForge API!");
});
app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT current_database()"
        );

        res.json({
            message: "IdeaForge database connected!",
            database: result.rows[0].current_database
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});
console.log("GET IDEAS ROUTE LOADED");
// API to get all ideas
app.get("/ideas", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM ideas ORDER BY created_at DESC"
        );

        res.json(result.rows);

    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            message: "Failed to fetch ideas"
        });
    }
});
// API to create a new idea
app.post("/ideas", async (req, res) => {
    try {
        const {
            title,
            category,
            stage,
            description,
            skills_needed,
            author_name
        } = req.body;

        const result = await pool.query(
            `INSERT INTO ideas
            (title, category, stage, description, skills_needed, author_name)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                title,
                category,
                stage,
                description,
                skills_needed || [],
                author_name || "Anonymous"
            ]
        );

        res.status(201).json({
            message: "Idea saved successfully!",
            idea: result.rows[0]
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            message: "Failed to save idea"
        });
    }
});
// API to update an existing idea
// UPDATE IDEA
app.put("/ideas/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, stage, description, skills_needed } = req.body;

        const result = await pool.query(
            `UPDATE ideas
             SET title = $1,
                 category = $2,
                 stage = $3,
                 description = $4,
                 skills_needed = $5
             WHERE id = $6
             RETURNING *`,
            [title, category, stage, description, skills_needed, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Idea not found" });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error("UPDATE IDEA ERROR:", error);
        res.status(500).json({ error: error.message });
    }
});

console.log("PUT IDEAS ROUTE LOADED");
// Start the server
const PORT = 3001;

app.listen(PORT, () => {
    console.log(`IdeaForge server running on port ${PORT}`);
});