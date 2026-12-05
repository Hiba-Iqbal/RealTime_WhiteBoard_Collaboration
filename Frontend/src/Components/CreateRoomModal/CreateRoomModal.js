
import React, { useState } from "react";
import Modal from "react-modal";
import { v4 as uuidv4 } from "uuid";
import { auth } from "../../Firebase/Firebase";
import styles from "./CreateRoomModal.module.css";
import { useNavigate } from "react-router-dom";

Modal.setAppElement("#root");

const CreateRoomModal = ({
	isOpen,
	onRequestClose,
	socket,
	setUser,
	user
}) => {
	const [roomKey, setRoomKey] = useState("");
	const [isCopied, setIsCopied] = useState(false);

	const navigate = useNavigate();

	const generateRoomKey = () => {
		const newRoomKey = uuidv4();
		setRoomKey(newRoomKey);
		setIsCopied(false);
	};

	const copyRoomKey = async () => {
		if (!roomKey) return;

		try {
			await navigator.clipboard.writeText(roomKey);
			setIsCopied(true);

			setTimeout(() => {
				setIsCopied(false);
			}, 3000);
		} catch (error) {
			console.error("Failed to copy room key:", error);
		}
	};

	const enterRoom = () => {
		if (!roomKey) return;

		const currentUser = auth.currentUser;

		if (currentUser) {
			const roomData = {
				roomId: roomKey,
				email: currentUser.email,
				userId: currentUser.uid,
				guest: false,
				host: true,
			};

			setUser(roomData);
			socket.emit("UserJoined", roomData);

			onRequestClose();
			navigate(`/${roomKey}`);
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
			contentLabel="Create a new room"
		>
			<div className={styles.modalHeader}>
				<div className={styles.icon}>＋</div>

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
				<h2>Create a room</h2>
				<p>
					Generate a unique room key and share it with
					your team to start collaborating.
				</p>
			</div>

			<div className={styles.roomSection}>
				<label htmlFor="roomKey">Your room key</label>

				<div className={styles.keyInputGroup}>
					<input
						id="roomKey"
						type="text"
						value={roomKey}
						placeholder="Generate a room key first"
						readOnly
					/>

					<button
						type="button"
						className={styles.copyButton}
						onClick={copyRoomKey}
						disabled={!roomKey}
					>
						{isCopied ? "Copied!" : "Copy"}
					</button>
				</div>

				<span className={styles.helperText}>
					Keep this key safe. Other participants will need it to join.
				</span>
			</div>

			<div className={styles.actions}>
				<button
					type="button"
					className={styles.generateButton}
					onClick={generateRoomKey}
				>
					{roomKey ? "Generate new key" : "Generate room key"}
				</button>

				<button
					type="button"
					className={styles.enterButton}
					onClick={enterRoom}
					disabled={!roomKey}
				>
					Enter room
					<span>→</span>
				</button>
			</div>
		</Modal>
	);
};

export default CreateRoomModal;
