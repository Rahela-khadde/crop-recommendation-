import { useEffect, useState } from "react";

import API from "../services/api";

function CropPlan() {

    const [plans, setPlans] =
        useState([]);

    const [form, setForm] =
        useState({
            crop: "",
            area: "",
            season: ""
        });


    const fetchPlans = async () => {

        try {

            const response =
                await API.get("/plans");

            setPlans(response.data);

        } catch (error) {

            console.error(error);

        }
    };


    useEffect(() => {

        fetchPlans();

    }, []);


    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    const addPlan = async (e) => {

        e.preventDefault();

        try {

            await API.post(
                "/plans",
                {
                    crop: form.crop,
                    area: Number(form.area),
                    season: form.season
                }
            );

            setForm({
                crop: "",
                area: "",
                season: ""
            });

            fetchPlans();

        } catch (error) {

            console.error(error);

        }
    };


    const deletePlan = async (id) => {

        try {

            await API.delete(
                `/plans/${id}`
            );

            fetchPlans();

        } catch (error) {

            console.error(error);

        }
    };


    return (

        <div className="plans-page">

            <h1>
                📅 Crop Planning
            </h1>


            <form
                className="plan-form"
                onSubmit={addPlan}
            >

                <input
                    type="text"
                    name="crop"
                    placeholder="Crop Name"
                    value={form.crop}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="area"
                    placeholder="Area in Acres"
                    value={form.area}
                    onChange={handleChange}
                    required
                />

                <select
                    name="season"
                    value={form.season}
                    onChange={handleChange}
                    required
                >

                    <option value="">
                        Select Season
                    </option>

                    <option value="Kharif">
                        Kharif
                    </option>

                    <option value="Rabi">
                        Rabi
                    </option>

                    <option value="Annual">
                        Annual
                    </option>

                </select>


                <button type="submit">
                    + Add Crop Plan
                </button>

            </form>


            <div className="plans-list">

                {plans.length === 0 ? (

                    <p>
                        No crop plans yet.
                    </p>

                ) : (

                    plans.map(plan => (

                        <div
                            className="plan-card"
                            key={plan._id}
                        >

                            <h3>
                                🌾 {plan.crop}
                            </h3>

                            <p>
                                Area:
                                {" "}
                                {plan.area} acres
                            </p>

                            <p>
                                Season:
                                {" "}
                                {plan.season}
                            </p>

                            <p>
                                Status:
                                {" "}
                                {plan.status}
                            </p>

                            <button
                                onClick={() =>
                                    deletePlan(plan._id)
                                }
                            >
                                Delete
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default CropPlan;