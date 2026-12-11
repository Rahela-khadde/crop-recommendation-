const CropPlan =
    require("../models/CropPlan");


const addPlan =
    async (req, res) => {

        try {

            const {
                crop,
                area,
                season
            } = req.body;


            const plan =
                await CropPlan.create({

                    userId: req.user.id,

                    crop,
                    area,
                    season

                });


            res.status(201).json(plan);

        } catch (error) {

            res.status(500).json({
                message: "Server error"
            });

        }
    };


const getPlans =
    async (req, res) => {

        try {

            const plans =
                await CropPlan.find({
                    userId: req.user.id
                });

            res.json(plans);

        } catch (error) {

            res.status(500).json({
                message: "Server error"
            });

        }
    };


const deletePlan =
    async (req, res) => {

        try {

            await CropPlan.findOneAndDelete({
                _id: req.params.id,
                userId: req.user.id
            });

            res.json({
                message: "Plan deleted"
            });

        } catch (error) {

            res.status(500).json({
                message: "Server error"
            });

        }
    };


module.exports = {
    addPlan,
    getPlans,
    deletePlan
};