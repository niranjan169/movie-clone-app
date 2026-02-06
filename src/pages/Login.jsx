import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleLogin = () => {
        if (email.trim()) {
            localStorage.setItem("user", email);
            navigate("/movies");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>🎬 MovieVerse</h1>

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input type="password" placeholder="Password" />

                <button onClick={handleLogin}>Login</button>
            </div>
        </div>
    );
}
