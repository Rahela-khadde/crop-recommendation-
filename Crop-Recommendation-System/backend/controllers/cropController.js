const Crop = require("../models/Crop");


const getCrops = async (req, res) => {

    try {

        const crops =
            await Crop.find();

        res.json(crops);

    } catch (error) {

        res.status(500).json({
            message: "Server error"
        });

    }
};


const getCropById =
    async (req, res) => {

        try {

            const crop =
                await Crop.findById(
                    req.params.id
                );

            if (!crop) {

                return res.status(404).json({
                    message: "Crop not found"
                });

            }

            res.json(crop);

        } catch (error) {

            res.status(500).json({
                message: "Server error"
            });

        }
    };


module.exports = {
    getCrops,
    getCropById
};