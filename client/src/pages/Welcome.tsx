import { useNavigate } from "react-router-dom";

function Welcome() {
    const navigate = useNavigate();

    function continueAsGuest() {
        localStorage.setItem("codearena_guest", "true");
        navigate("/home");
    }

    return (
        <div className="auth-page">
            <div className="auth-glow"></div>

            <div className="welcome-card">
                <div className="welcome-logo">
                    <span className="logo-icon">&lt;/&gt;</span>
                    CodeArena
                </div>

                <div className="welcome-badge">
                    CODE TOGETHER. BUILD TOGETHER.
                </div>

                <h1>
                    Welcome to <span>CodeArena</span>
                </h1>

                <p className="welcome-description">
                    Collaborate in real time, solve coding problems,
                    and improve your programming skills together.
                </p>

                <div className="welcome-actions">
                    <button
                        className="auth-primary-button"
                        onClick={() => navigate("/login")}
                    >
                        Log In
                    </button>

                    <button
                        className="auth-secondary-button"
                        onClick={() => navigate("/signup")}
                    >
                        Create an Account
                    </button>

                    <div className="welcome-divider">
                        <span>OR</span>
                    </div>

                    <button
                        className="guest-button"
                        onClick={continueAsGuest}
                    >
                        Continue Without Login →
                    </button>
                </div>

                <p className="welcome-footer">
                    Built for developers who learn by solving problems.
                </p>
            </div>
        </div>
    );
}

export default Welcome;