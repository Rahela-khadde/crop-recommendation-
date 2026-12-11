import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="home">

            <section className="hero">

                <div className="hero-content">

                    <h1>
                        🌾 Crop Recommendation System
                    </h1>

                    <p>
                        Smart crop planning assistance
                        based on soil and environmental
                        conditions.
                    </p>

                    <Link
                        to="/recommendation"
                        className="primary-btn"
                    >
                        🌱 Recommend a Crop
                    </Link>

                </div>

            </section>


            <section className="features">

                <h2>
                    How Our System Works
                </h2>

                <div className="feature-grid">

                    <div className="feature-card">
                        <h3>🧪 Enter Soil Data</h3>

                        <p>
                            Enter nitrogen, phosphorus,
                            potassium and soil pH.
                        </p>
                    </div>


                    <div className="feature-card">
                        <h3>🌦️ Add Conditions</h3>

                        <p>
                            Provide temperature,
                            humidity and rainfall.
                        </p>
                    </div>


                    <div className="feature-card">
                        <h3>🤖 Get Recommendation</h3>

                        <p>
                            Our system calculates crop
                            suitability.
                        </p>
                    </div>


                    <div className="feature-card">
                        <h3>📅 Plan Your Crop</h3>

                        <p>
                            Save and manage your
                            crop plans.
                        </p>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default Home;