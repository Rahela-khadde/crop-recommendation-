const mongoose = require("mongoose");

const recommendationSchema =
    new mongoose.Schema(
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },

            nitrogen: Number,
            phosphorus: Number,
            potassium: Number,

            temperature: Number,
            humidity: Number,

            ph: Number,
            rainfall: Number,

            recommendations: [
                {
                    crop: String,
                    score: Number
                }
            ]
        },

        {
            timestamps: true
        }
    );

module.exports =
    mongoose.model(
        "Recommendation",
        recommendationSchema
    );