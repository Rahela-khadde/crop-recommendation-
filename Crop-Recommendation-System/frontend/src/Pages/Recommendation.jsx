import { useState } from "react";

import API from "../services/api";

function Recommendation() {

    const [form, setForm] = useState({

        nitrogen: "",
        phosphorus: "",
        potassium: "",
        temperature: "",
        humidity: "",
        ph: "",
        rainfall: ""

    });


    const [results, setResults] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const response =
                await API.post(
                    "/recommend",
                    {
                        nitrogen: Number(form.nitrogen),
                        phosphorus: Number(form.phosphorus),
                        potassium: Number(form.potassium),
                        temperature: Number(form.temperature),
                        humidity: Number(form.humidity),
                        ph: Number(form.ph),
                        rainfall: Number(form.rainfall)
                    }
                );

            setResults(
                response.data.recommendations
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to generate recommendation"
            );

        } finally {

            setLoading(false);

        }
    };


    return (

        <div className="recommendation-page">

            <h1>
                🌱 Crop Recommendation
            </h1>

            <p>
                Enter your soil and environmental
                parameters.
            </p>


            <form
                className="recommendation-form"
                onSubmit={handleSubmit}
            >

                <div className="input-group">

                    <label>
                        Nitrogen (N)
                    </label>

                    <input
                        type="number"
                        name="nitrogen"
                        value={form.nitrogen}
                        onChange={handleChange}
                        required
                    />

                </div>


                <div className="input-group">

                    <label>
                        Phosphorus (P)
                    </label>

                    <input
                        type="number"
                        name="phosphorus"
                        value={form.phosphorus}
                        onChange={handleChange}
                        required
                    />

                </div>


                <div className="input-group">

                    <label>
                        Potassium (K)
                    </label>

                    <input
                        type="number"
                        name="potassium"
                        value={form.potassium}
                        onChange={handleChange}
                        required
                    />

                </div>


                <div className="input-group">

                    <label>
                        Temperature (°C)
                    </label>

                    <input
                        type="number"
                        name="temperature"
                        value={form.temperature}
                        onChange={handleChange}
                        required
                    />

                </div>


                <div className="input-group">

                    <label>
                        Humidity (%)
                    </label>

                    <input
                        type="number"
                        name="humidity"
                        value={form.humidity}
                        onChange={handleChange}
                        required
                    />

                </div>


                <div className="input-group">

                    <label>
                        Soil pH
                    </label>

                    <input
                        type="number"
                        step="0.1"
                        name="ph"
                        value={form.ph}
                        onChange={handleChange}
                        required
                    />

                </div>


                <div className="input-group">

                    <label>
                        Rainfall (mm)
                    </label>

                    <input
                        type="number"
                        name="rainfall"
                        value={form.rainfall}
                        onChange={handleChange}
                        required
                    />

                </div>


                <button
                    type="submit"
                    className="recommend-btn"
                >

                    {loading
                        ? "Analyzing..."
                        : "🌱 Recommend Crop"}

                </button>

            </form>


            {error && (
                <p className="error">
                    {error}
                </p>
            )}


            {results.length > 0 && (

                <div className="results">

                    <h2>
                        🌾 Recommended Crops
                    </h2>

                    <div className="result-grid">

                        {results.map(
                            (item, index) => (

                                <div
                                    className="result-card"
                                    key={item.crop}
                                >

                                    <div className="rank">
                                        #{index + 1}
                                    </div>

                                    <h3>
                                        🌾 {item.crop}
                                    </h3>

                                    <p>
                                        Suitability
                                    </p>

                                    <div className="score">
                                        {item.score}%
                                    </div>

                                </div>

                            )
                        )}

                    </div>

                </div>

            )}

        </div>
    );
}

export default Recommendation;