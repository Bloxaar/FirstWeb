// index.js
import express from "express";

const app = express();
app.use(express.json());

// Example endpoint Discord bot can call
let latestCommand = null;

app.post("/command", (req, res) => {
  const { command } = req.body;
  latestCommand = command;
  console.log("New command:", command);
  res.json({ success: true });
});

// Roblox can fetch the latest command
app.get("/command", (req, res) => {
  res.json({ command: latestCommand });
  latestCommand = null; // clear after fetch (optional)
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
