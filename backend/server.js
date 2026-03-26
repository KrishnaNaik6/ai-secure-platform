const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const analyzeRoute = require("./routes/analyze");

app.use("/analyze", analyzeRoute);

app.get("/", (req, res) => {
  res.send("AI Secure Platform Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));