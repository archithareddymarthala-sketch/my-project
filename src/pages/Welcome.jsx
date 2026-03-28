import { Link } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1>Welcome to TravelBook </h1>
        <p>Book Buses, Trains & Flights Easily</p>

        <div className="welcome-buttons">
          <Link to="/home">
            <button className="home-btn">Go to Home</button>
          </Link>

          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>

          <Link to="/signup">
            <button className="signup-btn">Signup</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Welcome;