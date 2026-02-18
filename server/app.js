import express from "express";
import cors from "cors";
import { initDB } from "./db/database.js";

const app = express();
app.use(cors());
app.use(express.json());

let db;

(async () => {
    db = await initDB();

    await db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      description TEXT,
      amount REAL,
      type TEXT,
      category TEXT,
      date TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
})();

app.get("/", (req, res) => {
    res.send("Finance Tracker API is running. Go to <a href='http://localhost:5173'>http://localhost:5173</a> to use the app.");
});

app.get("/transactions", async (req, res) => {
    const rows = await db.all("SELECT * FROM transactions");
    res.json(rows);
});

app.post("/transactions", async (req, res) => {
    try {
        const { description, amount, type, category, date } = req.body;
        const result = await db.run(
            "INSERT INTO transactions (description, amount, type, category, date) VALUES (?, ?, ?, ?, ?)",
            [description, amount, type, category || 'Uncategorized', date || new Date().toISOString()]
        );
        res.status(201).json({ id: result.lastID, description, amount, type, category, date });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.put("/transactions/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { description, amount, type, category, date } = req.body;
        await db.run(
            "UPDATE transactions SET description = ?, amount = ?, type = ?, category = ?, date = ? WHERE id = ?",
            [description, amount, type, category, date, id]
        );
        res.json({ message: "Transaction updated" });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.delete("/transactions/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await db.run("DELETE FROM transactions WHERE id = ?", [id]);
        res.json({ message: "Transaction deleted" });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
