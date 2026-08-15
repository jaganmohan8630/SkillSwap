const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
    sendRequest,
    getReceivedRequests,
    getSentRequests,
    updateRequestStatus
} = require("../controllers/requestController");

const router = express.Router();

router.post(
    "/",
    protect,
    sendRequest
);

router.get(
    "/received",
    protect,
    getReceivedRequests
);

router.get(
    "/sent",
    protect,
    getSentRequests
);

router.put(
    "/:id",
    protect,
    updateRequestStatus
);

module.exports = router;