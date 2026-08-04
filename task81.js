const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "charlie",       // Change if your MySQL has a password
    database: "todo_db"
});

// Connect to MySQL
db.connect((err) => {

    if (err) {
        console.log(err);
        return;
    }

    console.log("Database Connected");

});

// Insert Task
app.post("/tasks", (req, res) => {

    const { task } = req.body;

    db.query(
        "INSERT INTO tasks(task) VALUES(?)",
        [task],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Task Saved Successfully"
            });

        }
    );

});

// Display Tasks
app.get("/tasks", (req, res) => {

    db.query(
        "SELECT * FROM tasks",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);

        }
    );

});

// Update Task
app.put("/tasks/:id", (req, res) => {

    db.query(
        "UPDATE tasks SET task=? WHERE id=?",
        [req.body.task, req.params.id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Task Updated"
            });

        }
    );

});

// Delete Task
app.delete("/tasks/:id", (req, res) => {

    db.query(
        "DELETE FROM tasks WHERE id=?",
        [req.params.id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Task Deleted"
            });

        }
    );

});

// Start Server
app.listen(3000, () => {

    console.log("Server Running on Port 3000");

});