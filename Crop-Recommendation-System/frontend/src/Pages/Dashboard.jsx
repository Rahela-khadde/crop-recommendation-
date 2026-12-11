import { Link } from "react-router-dom";

function Dashboard() {

    const user =
        JSON.parse(
            localStorage.getItem("user")
        );

    return (

        <div className="dashboard">

            <h1>
                👋 Welcome, {user?.name || "Farmer"}
            </h1>

            <p>
                Manage your crop recommendations
                and crop plans.
            </p>


            <div className="dashboard-grid">

                <Link
                    to="/recommendation"
                    className="dashboard-card"
                >

                    <span>🌱</span>

                    <h3>
                        Crop Recommendation
                    </h3>

                    <p>
                        Find suitable crops
                        for your soil.
                    </p>

                </Link>


                <Link
                    to="/plans"
                    className="dashboard-card"
                >

                    <span>📅</span>

                    <h3>
                        Crop Planning
                    </h3>

                    <p>
                        Manage your planned crops.
                    </p>

                </Link>


                <Link
                    to="/history"
                    className="dashboard-card"
                >

                    <span>📜</span>

                    <h3>
                        History
                    </h3>

                    <p>
                        View previous recommendations.
                    </p>

                </Link>

            </div>

        </div>
    );
}

export default Dashboard;