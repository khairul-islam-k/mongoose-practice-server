const express = require("express");
const cors = require("cors");
const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/user", require("./routes/user.route"));

app.get("/", async (req, res) => {
    res.send("server running")
})

module.exports = app;