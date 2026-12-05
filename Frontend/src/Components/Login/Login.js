
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../Firebase/Firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import styles from "./Login.module.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

            navigate("/home");
        } catch (error) {
            console.error(error);

            const messages = {
                "auth/invalid-email":
                    "Please enter a valid email address.",
                "auth/invalid-credential":
                    "Incorrect email or password. Please try again.",
                "auth/user-not-found":
                    "No account found with this email address.",
                "auth/wrong-password":
                    "Incorrect password. Please try again.",
                "auth/too-many-requests":
                    "Too many attempts. Please try again later.",
                "auth/network-request-failed":
                    "Network error. Please check your connection.",
            };

            setError(
                messages[error.code] ||
                "Unable to sign in. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className={styles.page}>
            <div className={styles.wrapper}>
                <Link to="/" className={styles.brand}>
                    <span className={styles.brandMark}>W</span>
                    <span>Whiteboard</span>
                </Link>

                <section className={styles.card}>
                    <div className={styles.heading}>
                        <span className={styles.eyebrow}>
                            WELCOME BACK
                        </span>

                        <h1>Sign in to your account</h1>

                        <p>
                            Sign in to continue collaborating with your team.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className={styles.form}>
                        <div className={styles.field}>
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                        </div>

                        {error && (
                            <div className={styles.error} role="alert">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isLoading}
                        >
                            {isLoading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    <div className={styles.footer}>
                        Don't have an account?
                        <Link to="/register">Create an account</Link>
                    </div>
                </section>

                <p className={styles.bottomNote}>
                    A shared space for ideas and collaboration.
                </p>
            </div>
        </main>
    );
};

export default Login;
