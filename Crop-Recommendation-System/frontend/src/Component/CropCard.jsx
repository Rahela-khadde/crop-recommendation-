import { Link } from "react-router-dom";

function CropCard({ crop }) {

    return (

        <div className="crop-card">

            <h3>
                🌾 {crop.name}
            </h3>

            <p>
                Season: {crop.season}
            </p>

            <p>
                pH: {crop.phMin} - {crop.phMax}
            </p>

            <p>
                Temperature:
                {" "}
                {crop.temperatureMin} -
                {crop.temperatureMax} °C
            </p>

            <Link
                to={`/crop/${crop._id}`}
                className="small-btn"
            >
                View Details
            </Link>

        </div>
    );
}

export default CropCard;