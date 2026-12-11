import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Component/Navbar";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Recommendation from "./Pages/Recommendation";
import CropDetails from "./Pages/CropDetails";
import CropPlan from "./Pages/CropPlan";
import History from "./Pages/History";

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/recommendation" element={<Recommendation />} />
                <Route path="/crop/:id" element={<CropDetails />} />
                <Route path="/plans" element={<CropPlan />} />
                <Route path="/history" element={<History />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;