
import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Heart, Users } from "lucide-react";
import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function Navbar() {
  const { favourites } = useContext(StudentContext);
  const location = useLocation();

  const isStudentPage = location.pathname === "/";
  const isFavouritePage = location.pathname === "/favourites";

  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <Link to="/" className="nav-logo">
          <div className="logo-icon">
            <GraduationCap size={25} />
          </div>

          <div className="logo-text">
            <h2>StudentHub</h2>
            <span>Manage your favourites</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">

          <Link
            to="/"
            className={`nav-link ${isStudentPage ? "active" : ""}`}
          >
            <Users size={18} />
            <span>Students</span>
          </Link>

          <Link
            to="/favourites"
            className={`nav-link ${isFavouritePage ? "active" : ""}`}
          >
            <Heart size={18} />
            <span>Favourites</span>

            <span className="favourite-count">
              {favourites.length}
            </span>
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
