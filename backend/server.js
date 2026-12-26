const { DatabaseSync  }  = require("node:sqlite");
const db = new DatabaseSync("expenses.db");

db.exec(`CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY,
    name Text,
    amount INTEGER
)`);
const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());

app.get("/", (req, res) => {
  res.send("Expense Tracker server is running");
});
const expenses = [
    { name: "Tea", amount: 15 },
    { name: "Bus", amount: 30 }
];

app.get("/expenses", (req, res) => {
    const rows = db.prepare("SELECT * FROM expenses").all();
    res.json(rows);
});
app.use(express.json());

app.post("/expenses", (req, res) => {
    db.prepare("INSERT INTO expenses (name, amount) VALUES (?, ?)")
      .run(req.body.name, req.body.amount);
    res.json(req.body);
});
app.delete("/expenses/:index", (req, res) => {
    db.prepare("DELETE FROM expenses WHERE id = (SELECT id FROM expenses LIMIT 1 OFFSET ?)")
     .run(Number(req.params.index));
    res.json({message: "Deleted" });
});
app.listen(3000, () => {
  console.log("Server started on port 3000");
});
