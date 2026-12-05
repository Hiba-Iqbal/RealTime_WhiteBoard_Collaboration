
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CreateRoomModal from "./../../Components/CreateRoomModal/CreateRoomModal";
import JoinRoomModal from "../../Components/JoinRoomModal/JoinRoomModal";
import styles from "./Home.module.css";
import { auth } from "../../Firebase/Firebase";
import { signOut } from "firebase/auth";

const Home = ({ socket, setUser, user }) => {
    const [isCreateRoomModalOpen, setCreateRoomModalOpen] = useState(false);
    const [isJoinRoomModalOpen, setJoinRoomModalOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const navigate = useNavigate();

    const openCreateRoomModal = () => setCreateRoomModalOpen(true);
    const closeCreateRoomModal = () => setCreateRoomModalOpen(false);

    const openJoinRoomModal = () => setJoinRoomModalOpen(true);
    const closeJoinRoomModal = () => setJoinRoomModalOpen(false);

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true);
            await signOut(auth);
            setUser(null);
            navigate("/login");
        } catch (error) {
            console.error("Error during logout:", error.message);
            setIsLoggingOut(false);
        }
    };

    return (
        <main className={styles.homePage}>
            <nav className={styles.navbar}>
                <div className={styles.brand}>
                    <span className={styles.brandMark}>W</span>
                    <span>Whiteboard</span>
                </div>

                <button
                    className={styles.logoutButton}
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                >
                    {isLoggingOut ? "Signing out..." : "Sign out"}
                </button>
            </nav>

            <section className={styles.content}>
                <div className={styles.welcomeSection}>
                    <span className={styles.eyebrow}>
                        YOUR WORKSPACE
                    </span>

                    <h1>
                        Welcome{user?.name ? `, ${user.name}` : " back"}.
                    </h1>

                    <p>
                        A space to think, create and collaborate.
                        Start a new whiteboard or join your team's workspace.
                    </p>
                </div>

                <div className={styles.sectionHeading}>
                    <h2>Get started</h2>
                    <span>Choose how you'd like to continue</span>
                </div>

                <div className={styles.actionGrid}>
                    <article className={styles.actionCard}>
                        <div className={styles.cardIcon}>＋</div>

                        <h3>Create a room</h3>

                        <p>
                            Start a new collaborative whiteboard and
                            invite others to share their ideas.
                        </p>

                        <button
                            className={styles.primaryButton}
                            onClick={openCreateRoomModal}
                        >
                            Create room
                            <span>→</span>
                        </button>
                    </article>

                    <article className={styles.actionCard}>
                        <div className={styles.joinIcon}>↗</div>

                        <h3>Join a room</h3>

                        <p>
                            Already have a room ID? Enter an existing
                            room and continue collaborating.
                        </p>

                        <button
                            className={styles.secondaryButton}
                            onClick={openJoinRoomModal}
                        >
                            Join room
                            <span>→</span>
                        </button>
                    </article>
                </div>

                <div className={styles.bottomMessage}>
                    <span className={styles.statusDot}></span>
                    Ready when you are. Your next idea starts here.
                </div>
            </section>

            <CreateRoomModal
                socket={socket}
                setUser={setUser}
                isOpen={isCreateRoomModalOpen}
                onRequestClose={closeCreateRoomModal}
                user={user}
            />

            <JoinRoomModal
                socket={socket}
                setUser={setUser}
                isOpen={isJoinRoomModalOpen}
                onRequestClose={closeJoinRoomModal}
                user={user}
            />
        </main>
    );
};

export default Home;
