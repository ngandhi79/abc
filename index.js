let express = require("express");
let app = express();
app.get("/", (req, rep) => {
  console.log("root");
});
app.get("/login", (req, rep) => {
  console.log("login");
});
app.listen(1001, () => {
  console.log("start server");
});
