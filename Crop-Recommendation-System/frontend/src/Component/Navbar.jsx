import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (

        <nav className="navbar">

            <div className="logo">
                🌾 CropSmart
            </div>

            <div className="nav-links">

                <Link to="/">
                    Home
                </Link>

                {token && (
                    <>
                        <Link to="/dashboard">
                            Dashboard
                        </Link>

                        <Link to="/recommendation">
                            Recommend
                        </Link>

                        <Link to="/plans">
                            Crop Plans
                        </Link>

                        <Link to="/history">
                            History
                        </Link>

                        <button
                            onClick={logout}
                            className="logout-btn"
                        >
                            Logout
                        </button>
                    </>
                )}

                {!token && (
                    <>
                        <Link to="/login">
                            Login
                        </Link>

                        <Link to="/register">
                            Register
                        </Link>
                    </>
                )}

            </div>

        </nav>
    );
}

export default Navbar;