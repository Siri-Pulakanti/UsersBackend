const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("HomePage");
});
app.get("/aboutus", (req, res) => {
  res.send("AboutUsPage");
});
app.get("/user/:name", (req, res) => {
  res.send(`hi ${req.params.name}`);
});
app.listen(3000);
