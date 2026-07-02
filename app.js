const express = require('express');
const { name } = require("sqlite");
const sql = require("sqlite3");
const path = require("path");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/create-tables", (req, res) => {
    const db = new sql.Database('database.db');
});

module.exports = app;