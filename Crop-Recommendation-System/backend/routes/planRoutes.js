const express = require("express");

const protect =
    require("../middleware/authMiddleware");

const {
    addPlan,
    getPlans,
    deletePlan
} =
    require("../controllers/planController");

const router = express.Router();

router.post(
    "/",
    protect,
    addPlan
);

router.get(
    "/",
    protect,
    getPlans
);

router.delete(
    "/:id",
    protect,
    deletePlan
);

module.exports = router;