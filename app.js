const express = require("express");
const cors = require("cors");
const routes = require("./src/routes");
const { notFound, errorHandler } = require("./src/middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;