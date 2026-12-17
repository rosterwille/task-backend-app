const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use("/api/auth", require("./routrs/authRouters"));
app.use("/api/tasl", require("./routrs/taskRouter"));
module.exports = { signup, login };