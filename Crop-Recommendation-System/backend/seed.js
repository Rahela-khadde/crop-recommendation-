const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Crop = require("./models/Crop");

dotenv.config();

const crops = [

    {
        name: "Rice",

        nitrogenMin: 60,
        nitrogenMax: 100,

        phosphorusMin: 35,
        phosphorusMax: 60,

        potassiumMin: 35,
        potassiumMax: 60,

        temperatureMin: 20,
        temperatureMax: 35,

        humidityMin: 70,
        humidityMax: 90,

        phMin: 5.5,
        phMax: 7,

        rainfallMin: 150,
        rainfallMax: 300,

        season: "Kharif"
    },

    {
        name: "Maize",

        nitrogenMin: 50,
        nitrogenMax: 100,

        phosphorusMin: 30,
        phosphorusMax: 60,

        potassiumMin: 20,
        potassiumMax: 50,

        temperatureMin: 18,
        temperatureMax: 32,

        humidityMin: 50,
        humidityMax: 80,

        phMin: 5.5,
        phMax: 7.5,

        rainfallMin: 50,
        rainfallMax: 150,

        season: "Kharif"
    },

    {
        name: "Cotton",

        nitrogenMin: 50,
        nitrogenMax: 100,

        phosphorusMin: 30,
        phosphorusMax: 60,

        potassiumMin: 30,
        potassiumMax: 60,

        temperatureMin: 21,
        temperatureMax: 35,

        humidityMin: 50,
        humidityMax: 80,

        phMin: 5.5,
        phMax: 8,

        rainfallMin: 50,
        rainfallMax: 150,

        season: "Kharif"
    },

    {
        name: "Wheat",

        nitrogenMin: 50,
        nitrogenMax: 100,

        phosphorusMin: 30,
        phosphorusMax: 60,

        potassiumMin: 20,
        potassiumMax: 50,

        temperatureMin: 10,
        temperatureMax: 25,

        humidityMin: 40,
        humidityMax: 70,

        phMin: 6,
        phMax: 7.5,

        rainfallMin: 30,
        rainfallMax: 100,

        season: "Rabi"
    },

    {
        name: "Sugarcane",

        nitrogenMin: 80,
        nitrogenMax: 120,

        phosphorusMin: 40,
        phosphorusMax: 70,

        potassiumMin: 40,
        potassiumMax: 80,

        temperatureMin: 20,
        temperatureMax: 35,

        humidityMin: 60,
        humidityMax: 90,

        phMin: 6,
        phMax: 7.5,

        rainfallMin: 100,
        rainfallMax: 250,

        season: "Annual"
    }

];

const seedDatabase = async () => {

    try {

        await mongoose.connect(
            process.env.MONGO_URI
        );

        await Crop.deleteMany();

        await Crop.insertMany(crops);

        console.log("Crop data inserted");

        process.exit();

    } catch (error) {

        console.error(error);

        process.exit(1);
    }
};

seedDatabase();