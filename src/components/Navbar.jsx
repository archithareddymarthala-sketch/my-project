import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">TravelBook</h2>
      <div className="nav-links">
        <Link to="/">Welcome</Link>
        <Link to="/home">Home</Link>
        <Link to="/support">Support</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup" className="signup-btn">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;