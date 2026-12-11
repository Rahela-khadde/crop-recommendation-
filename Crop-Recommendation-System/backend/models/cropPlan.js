const mongoose = require("mongoose");

const cropPlanSchema =
    new mongoose.Schema(
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true
            },

            crop: {
                type: String,
                required: true
            },

            area: {
                type: Number,
                required: true
            },

            season: {
                type: String
            },

            status: {
                type: String,
                default: "Planned"
            }
        },

        {
            timestamps: true
        }
    );

module.exports =
    mongoose.model(
        "CropPlan",
        cropPlanSchema
    );