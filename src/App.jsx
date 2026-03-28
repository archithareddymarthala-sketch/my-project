import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Welcome from "./pages/Welcome";
import Dashboard from "./pages/Dashboard";
import Support from "./pages/Support";
import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/home" element={<Dashboard />} />
        <Route path="/support" element={<Support />} />
        <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/support" element={<Support />} />
      </Routes>
    </>
  );
}

export default App;