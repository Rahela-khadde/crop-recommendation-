const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    nitrogenMin: Number,
    nitrogenMax: Number,

    phosphorusMin: Number,
    phosphorusMax: Number,

    potassiumMin: Number,
    potassiumMax: Number,

    temperatureMin: Number,
    temperatureMax: Number,

    humidityMin: Number,
    humidityMax: Number,

    phMin: Number,
    phMax: Number,

    rainfallMin: Number,
    rainfallMax: Number,

    season: String

});

module.exports =
    mongoose.model("Crop", cropSchema);