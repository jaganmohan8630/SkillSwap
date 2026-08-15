const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
    getConnections
} = require("../controllers/connectionController");

const router = express.Router();

router.get(
    "/",
    protect,
    getConnections
);

module.exports = router;