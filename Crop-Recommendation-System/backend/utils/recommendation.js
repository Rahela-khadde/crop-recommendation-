const calculateScore = (value, min, max) => {

    if (value >= min && value <= max) {
        return 100;
    }

    const distance =
        value < min
            ? min - value
            : value - max;

    const range = max - min;

    const score =
        100 - (distance / range) * 100;

    return Math.max(0, score);
};


const calculateCropScore = (input, crop) => {

    const scores = [

        calculateScore(
            input.nitrogen,
            crop.nitrogenMin,
            crop.nitrogenMax
        ),

        calculateScore(
            input.phosphorus,
            crop.phosphorusMin,
            crop.phosphorusMax
        ),

        calculateScore(
            input.potassium,
            crop.potassiumMin,
            crop.potassiumMax
        ),

        calculateScore(
            input.temperature,
            crop.temperatureMin,
            crop.temperatureMax
        ),

        calculateScore(
            input.humidity,
            crop.humidityMin,
            crop.humidityMax
        ),

        calculateScore(
            input.ph,
            crop.phMin,
            crop.phMax
        ),

        calculateScore(
            input.rainfall,
            crop.rainfallMin,
            crop.rainfallMax
        )

    ];

    const total =
        scores.reduce(
            (sum, score) => sum + score,
            0
        );

    return Number(
        (total / scores.length).toFixed(2)
    );
};

module.exports =
    calculateCropScore;