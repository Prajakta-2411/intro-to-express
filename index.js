const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("form");
});

app.post("/form-data", (req, res) => {
  const formData = req.body;
  console.log(formData);
  res.render("submit", { data: formData });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
