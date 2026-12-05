
import React, { useState } from "react";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";
import styles from "./JoinRoomModal.module.css";
import { auth } from "../../Firebase/Firebase";

Modal.setAppElement("#root");

const JoinRoomModal = ({
    isOpen,
    onRequestClose,
    socket,
    setUser
}) => {
    const [roomKey, setRoomKey] = useState("");
    const navigate = useNavigate();

    const enterRoom = (e) => {
        e.preventDefault();

        const roomId = roomKey.trim();
        const currentUser = auth.currentUser;

        if (!roomId) return;

        if (currentUser) {
            const roomData = {
                roomId,
                email: currentUser.email,
                userId: currentUser.uid,
                host: false,
                guest: true,
            };

            setUser(roomData);
            socket.emit("UserJoined", roomData);

            onRequestClose();
            navigate(`/${roomId}`);
        } else {
            console.log("User not logged in");
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onRequestClose}
            className={styles.modalContent}
            overlayClassName={styles.overlay}
            contentLabel="Join an existing room"
        >
            <div className={styles.modalHeader}>
                <div className={styles.icon}>↗</div>

                <button
                    type="button"
                    className={styles.closeButton}
                    onClick={onRequestClose}
                    aria-label="Close modal"
                >
                    ×
                </button>
            </div>

            <div className={styles.heading}>
                <h2>Join a room</h2>
                <p>
                    Enter the room key shared by your team
                    to join their collaborative whiteboard.
                </p>
            </div>

            <form onSubmit={enterRoom}>
                <div className={styles.roomSection}>
                    <label htmlFor="roomKey">Room key</label>

                    <input
                        id="roomKey"
                        type="text"
                        value={roomKey}
                        onChange={(e) => setRoomKey(e.target.value)}
                        placeholder="Paste your room key here"
                        autoComplete="off"
                        required
                    />

                    <span className={styles.helperText}>
                        Make sure you enter the complete room key.
                    </span>
                </div>

                <button
                    type="submit"
                    className={styles.enterButton}
                    disabled={!roomKey.trim()}
                >
                    Join room
                    <span>→</span>
                </button>
            </form>
        </Modal>
    );
};

export default JoinRoomModal;
