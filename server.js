const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Student Management Full Stack API is Running!");
});

// GET ALL STUDENTS
app.get("/api/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(results);
    });
});

// ADD STUDENT
app.post("/api/students", (req, res) => {
    const { name, email, phone, department, year } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email are required"
        });
    }

    const sql = "INSERT INTO students (name, email, phone, department, year) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, email, phone, department, year], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            message: "Student added successfully!",
            studentId: result.insertId
        });
    });
});

// UPDATE STUDENT
app.put("/api/students/:id", (req, res) => {
    const { name, email, phone, department, year } = req.body;
    const { id } = req.params;

    const sql = "UPDATE students SET name=?, email=?, phone=?, department=?, year=? WHERE id=?";

    db.query(sql, [name, email, phone, department, year, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated successfully!" });
    });
});

// DELETE STUDENT
app.delete("/api/students/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM students WHERE id=?", [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted successfully!" });
    });
});

// START SERVER
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});