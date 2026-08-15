const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
    getProfile,
    updateProfile,
    findStudents,
    getStudentById
} = require("../controllers/userController");

const router = express.Router();

router.get(
    "/profile",
    protect,
    getProfile
);

router.put(
    "/profile",
    protect,
    updateProfile
);

router.get(
    "/find",
    protect,
    findStudents
);

router.get(
    "/:id",
    protect,
    getStudentById
);

module.exports = router;