import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./auth.css";

function Signup() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSignup(event: React.FormEvent) {
        event.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/auth/signup", {
                name,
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
                err.response?.data?.message ||
                    "Unable to create account. Try again."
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

                <h1>Create Account</h1>

                <p className="welcome-description">
                    Join CodeArena and start coding together.
                </p>

                <form className="welcome-actions" onSubmit={handleSignup}>
                    <input
                        className="auth-input"
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={50}
                        required
                    />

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
                        placeholder="Password (minimum 8 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        maxLength={72}
                        required
                    />

                    <input
                        className="auth-input"
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />

                    {error && <p className="auth-error">{error}</p>}

                    <button
                        className="auth-primary-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Sign Up"}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/login">Log In</Link>
                </p>

                <Link to="/" className="auth-back">
                    ← Back to Welcome
                </Link>
            </div>
        </div>
    );
}

export default Signup;