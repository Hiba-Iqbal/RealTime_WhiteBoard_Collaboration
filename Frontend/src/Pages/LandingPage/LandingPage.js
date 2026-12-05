
import React from "react";
import { Link } from "react-router-dom";
import styles from "./LandingPage.module.css";

const LandingPage = () => {
    return (
        <main className={styles.container}>
            <nav className={styles.navbar}>
                <Link to="/" className={styles.logo}>
                    <span className={styles.logoIcon}>W</span>
                    Whiteboard
                </Link>

                <Link to="/login" className={styles.navLogin}>
                    Log in
                </Link>
            </nav>

            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <span className={styles.tagline}>
                        A BETTER WAY TO CREATE TOGETHER
                    </span>

                    <h1>
                        Great ideas start
                        <br />
                        with a <span>blank canvas.</span>
                    </h1>

                    <p className={styles.description}>
                        Bring your ideas to life with a shared whiteboard.
                        Sketch, brainstorm, and collaborate with your team
                        in real-time, wherever you are.
                    </p>

                    <div className={styles.actions}>
                        <Link
                            to="/register"
                            className={styles.primaryBtn}
                        >
                            Get Started
                            <span>→</span>
                        </Link>

                        <Link
                            to="/login"
                            className={styles.secondaryBtn}
                        >
                            Log in
                        </Link>
                    </div>

                    <p className={styles.note}>
                        Create a room. Invite your team. Start creating.
                    </p>
                </div>

                <div className={styles.preview}>
                    <div className={styles.previewHeader}>
                        <div className={styles.windowDots}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <span className={styles.previewTitle}>
                            Untitled board
                        </span>

                        <span className={styles.liveBadge}>
                            <span></span>
                            Live
                        </span>
                    </div>

                    <div className={styles.canvas}>
                        <div className={styles.stickyNote}>
                            <span>01 / IDEAS</span>
                            <strong>Think big.</strong>
                            <p>Every great project starts somewhere.</p>
                        </div>

                        <div className={styles.circleShape}></div>

                        <div className={styles.sketchLine}></div>

                        <div className={styles.secondNote}>
                            Let's build something amazing!
                        </div>
                    </div>

                    <div className={styles.previewFooter}>
                        A space for ideas to grow.
                    </div>
                </div>
            </section>

            <footer className={styles.footer}>
                <span>Collaborate without limits.</span>
                <span>Made for creative minds.</span>
            </footer>
        </main>
    );
};

export default LandingPage;
