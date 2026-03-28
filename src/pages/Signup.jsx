import "./Auth.css";

function Signup() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account</h2>
        <form>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Signup</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;