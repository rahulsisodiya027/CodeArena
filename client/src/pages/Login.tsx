import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./auth.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(event: React.FormEvent) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("codearena_token", response.data.token);
            localStorage.setItem(
                "codearena_user",
                JSON.stringify(response.data.user)
            );

            localStorage.removeItem("codearena_guest");

            navigate("/home");
        } catch (err: any) {
            setError(
                err.response?.data?.message || "Unable to log in. Try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-glow"></div>

            <div className="welcome-card">
                <Link to="/" className="welcome-logo">
                    <span className="logo-icon">&lt;/&gt;</span>
                    CodeArena
                </Link>

                <h1>Welcome Back</h1>

                <p className="welcome-description">
                    Log in to continue your coding journey.
                </p>

                <form className="welcome-actions" onSubmit={handleLogin}>
                    <input
                        className="auth-input"
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        className="auth-input"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        className="auth-primary-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Log In"}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>

                <Link to="/" className="auth-back">
                    ← Back to Welcome
                </Link>
            </div>
        </div>
    );
}

export default Login;