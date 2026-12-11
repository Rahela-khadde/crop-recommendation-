const express = require("express");

const protect =
    require("../middleware/authMiddleware");

const {
    recommendCrop,
    getHistory
} =
    require("../controllers/recommendationController");

const router = express.Router();

router.post(
    "/",
    protect,
    recommendCrop
);

router.get(
    "/history",
    protect,
    getHistory
);

module.exports = router;