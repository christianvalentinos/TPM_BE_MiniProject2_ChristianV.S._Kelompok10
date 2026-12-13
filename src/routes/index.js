const express = require("express");
const positionRoutes = require("./positionRoutes");
const playerRoutes = require("./playerRoutes");

const router = express.Router();

router.use("/positions", positionRoutes);
router.use("/players", playerRoutes);

module.exports = router;