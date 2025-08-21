const express = require("express");
const app = express();
const orderRouter = require("./routes/orders");
const userRouter = require("./routes/users");
function logger(req, res, next) {
  console.log(`${req.method} request made to ${req.url}`);
  next();
}

app.use(logger);

app.use("/orders", orderRouter);
app.use("/users", userRouter);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
