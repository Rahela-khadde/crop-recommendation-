const Crop = require("../models/Crop");

const Recommendation =
    require("../models/Recommendation");

const calculateCropScore =
    require("../utils/recommendation");
const getHistory = async (req, res) => {

    try {

        const history =
            await Recommendation.find({
                userId: req.user.id
            }).sort({
                createdAt: -1
            });

        res.json(history);

    } catch (error) {

        res.status(500).json({
            message: "Unable to get history"
        });

    }
};

const recommendCrop =
    async (req, res) => {

        try {

            const {
                nitrogen,
                phosphorus,
                potassium,
                temperature,
                humidity,
                ph,
                rainfall
            } = req.body;


            if (
                nitrogen === undefined ||
                phosphorus === undefined ||
                potassium === undefined ||
                temperature === undefined ||
                humidity === undefined ||
                ph === undefined ||
                rainfall === undefined
            ) {

                return res.status(400).json({
                    message:
                        "All parameters are required"
                });

            }


            const crops =
                await Crop.find();


            const results =
                crops.map(crop => {

                    const score =
                        calculateCropScore(
                            {
                                nitrogen,
                                phosphorus,
                                potassium,
                                temperature,
                                humidity,
                                ph,
                                rainfall
                            },
                            crop
                        );

                    return {
                        crop: crop.name,
                        score
                    };

                });


            results.sort(
                (a, b) =>
                    b.score - a.score
            );


            const topThree =
                results.slice(0, 3);


            await Recommendation.create({

                userId: req.user
                    ? req.user.id
                    : null,

                nitrogen,
                phosphorus,
                potassium,
                temperature,
                humidity,
                ph,
                rainfall,

                recommendations:
                    topThree
            });


            res.json({

                message:
                    "Recommendation generated",

                recommendations:
                    topThree

            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Server error"
            });

        }

    };

module.exports = {
    recommendCrop,
    getHistory
};