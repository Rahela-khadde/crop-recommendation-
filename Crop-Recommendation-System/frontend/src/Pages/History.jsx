import { useEffect, useState } from "react";

import API from "../services/api";

function History() {

    const [history, setHistory] =
        useState([]);


    useEffect(() => {

        const fetchHistory =
            async () => {

                try {

                    const response =
                        await API.get(
                            "/recommend/history"
                        );

                    setHistory(
                        response.data
                    );

                } catch (error) {

                    console.error(error);

                }

            };

        fetchHistory();

    }, []);


    return (

        <div className="history-page">

            <h1>
                📜 Recommendation History
            </h1>


            {history.length === 0 ? (

                <p>
                    No recommendation history found.
                </p>

            ) : (

                <div className="history-list">

                    {history.map(item => (

                        <div
                            className="history-card"
                            key={item._id}
                        >

                            <h3>
                                🌱 Recommendation
                            </h3>

                            <p>
                                Date:
                                {" "}
                                {new Date(
                                    item.createdAt
                                ).toLocaleDateString()}
                            </p>

                            <p>
                                pH:
                                {" "}
                                {item.ph}
                            </p>

                            <p>
                                Temperature:
                                {" "}
                                {item.temperature}°C
                            </p>

                            <div>

                                <strong>
                                    Recommended:
                                </strong>

                                {item.recommendations.map(
                                    recommendation => (

                                        <p
                                            key={
                                                recommendation.crop
                                            }
                                        >
                                            🌾{" "}
                                            {recommendation.crop}
                                            {" — "}
                                            {recommendation.score}%
                                        </p>

                                    )
                                )}

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default History;