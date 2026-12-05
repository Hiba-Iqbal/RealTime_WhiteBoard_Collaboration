
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../../Firebase/Firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import styles from "./Register.module.css";

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            await createUserWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

            navigate("/home");
        } catch (error) {
            console.error(error);

            const messages = {
                "auth/email-already-in-use":
                    "An account with this email already exists.",
                "auth/invalid-email":
                    "Please enter a valid email address.",
                "auth/weak-password":
                    "Your password must be at least 6 characters.",
                "auth/network-request-failed":
                    "Network error. Please check your connection.",
            };

            setError(
                messages[error.code] ||
                "Something went wrong. Please try again."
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
                            GET STARTED
                        </span>

                        <h1>Create your account</h1>

                        <p>
                            Bring your ideas together. Create an account
                            to start collaborating with your team.
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className={styles.form}>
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
                                placeholder="At least 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="new-password"
                                minLength={6}
                                required
                            />
                            <span className={styles.hint}>
                                Use at least 6 characters.
                            </span>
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
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>
                    </form>

                    <div className={styles.footer}>
                        Already have an account?
                        <Link to="/login">Sign in</Link>
                    </div>
                </section>

                <p className={styles.bottomNote}>
                    A shared space for ideas and collaboration.
                </p>
            </div>
        </main>
    );
};

export default Register;
