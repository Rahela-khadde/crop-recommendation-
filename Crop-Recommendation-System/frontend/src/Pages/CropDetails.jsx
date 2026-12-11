import { useEffect, useState } from "react";

import {
    useParams
} from "react-router-dom";

import API from "../services/api";

function CropDetails() {

    const { id } = useParams();

    const [crop, setCrop] =
        useState(null);

    useEffect(() => {

        const fetchCrop = async () => {

            try {

                const response =
                    await API.get(
                        `/crops/${id}`
                    );

                setCrop(response.data);

            } catch (error) {

                console.error(error);

            }

        };

        fetchCrop();

    }, [id]);


    if (!crop) {

        return (
            <div className="loading">
                Loading...
            </div>
        );

    }


    return (

        <div className="crop-details">

            <h1>
                🌾 {crop.name}
            </h1>

            <div className="details-grid">

                <div>
                    <strong>
                        Season
                    </strong>

                    <p>
                        {crop.season}
                    </p>
                </div>


                <div>
                    <strong>
                        Soil pH
                    </strong>

                    <p>
                        {crop.phMin}
                        {" - "}
                        {crop.phMax}
                    </p>
                </div>


                <div>
                    <strong>
                        Temperature
                    </strong>

                    <p>
                        {crop.temperatureMin}
                        {" - "}
                        {crop.temperatureMax} °C
                    </p>
                </div>


                <div>
                    <strong>
                        Humidity
                    </strong>

                    <p>
                        {crop.humidityMin}
                        {" - "}
                        {crop.humidityMax}%
                    </p>
                </div>


                <div>
                    <strong>
                        Rainfall
                    </strong>

                    <p>
                        {crop.rainfallMin}
                        {" - "}
                        {crop.rainfallMax} mm
                    </p>
                </div>

            </div>

        </div>
    );
}

export default CropDetails;