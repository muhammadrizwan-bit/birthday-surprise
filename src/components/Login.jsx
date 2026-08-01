import { useState } from "react";
import "../components/Login.css";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("02/08/2003");

  const navigate = useNavigate();

  // Change these locally
  const CORRECT_NAME = "Malaika";
  const CORRECT_PASSWORD = "02/08/2003";

  const handleLogin = () => {
    if (
      name.trim().toLowerCase() === CORRECT_NAME.toLowerCase() &&
      password.trim() === CORRECT_PASSWORD
    ) {
      Swal.fire({
        icon: "success",
        title: "Welcome ❤️",
        text: "Opening your Birthday Surprise...",
        confirmButtonColor: "#ff4d88",
        timer: 3000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        if (onLogin) onLogin();
        navigate("/wish");
      }, 3000);
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "Please enter the correct name and birthday date ❤️",
        confirmButtonColor: "#ff4d88",
      });
    }
  };

  return (
    <div className="login-page">
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div className="hearts">
        {[...Array(20)].map((_, i) => (
          <FaHeart
            key={i}
            className="heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 70, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>❤️ Welcome ❤️</h1>

        <p className="subtitle">
          Enter your special name & birthday date
        </p>

        <p className="subtitle">
          Enter your name (Malaika❤️) and date of birth (DD/MM/YYYY)
        </p>

        <input
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="DD/MM/YYYY"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Open My Surprise ❤️
        </button>
      </motion.div>
    </div>
  );
}