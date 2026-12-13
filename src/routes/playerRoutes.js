const express = require("express");
const c = require("../controllers/playerController");
const { validateId, validatePlayer } = require("../middlewares/validator");

const router = express.Router();

router.get("/", c.getAllPlayers);
router.get("/:id", validateId, c.getPlayerById);
router.post("/", validatePlayer, c.createPlayer);
router.put("/:id", validateId, validatePlayer, c.updatePlayer);
router.delete("/:id", validateId, c.deletePlayer);

module.exports = router;