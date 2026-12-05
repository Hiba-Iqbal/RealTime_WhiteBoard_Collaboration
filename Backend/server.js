const express = require("express");
const app = express();

const server = require("http").createServer(app);
const { Server } = require("socket.io");

const { addUser, getUser, removeUser, getUsersInRoom } = require("./utils/users");

const io = new Server(server);

// routes
app.get("/", (req, res) => {
	res.send(
		"This is mern realtime board sharing app official server by fullyworld web tutorials"
	);
});

let roomIdGlobal, imgURLGlobal;

io.on("connection", (socket) => {
	socket.on("UserJoined", (data) => {
		const { email, userId, roomId, host, guest } = data;
		roomIdGlobal = roomId;
		socket.join(roomId);
		const users = addUser({
			email,
			userId,
			roomId,
			host,
			guest,
			socketId: socket.id,
		});
		socket.emit("UserIsJoined", users);
		console.log({ email, userId });
		socket.broadcast.to(roomId).emit("allUsers", users);
		socket.broadcast.to(roomId).emit("drawingResponse", {
			imageUrl: imgURLGlobal,
		});
	});

	// Handle events or broadcast messages as needed
	socket.on("drawing", (data) => {
		imgURLGlobal = data.imageUrl;
		socket.broadcast.to(roomIdGlobal).emit("drawingResponse", {
			imageUrl: data,
		});
	});

	socket.on("clearCanvas", () => {
		// Broadcast the clearCanvas event to all connected clients
		io.emit("clearCanvas");
	});
	socket.on("message", (data) => {
		const { message } = data;
		const user = getUser(socket.id);
		if (user) {
			socket.broadcast
				.to(roomIdGlobal)
				.emit("messageResponse", {
					message,
					email: user.email,
					timestamp: new Date(),
				});
		}
	});
	socket.on("leaveRoom", (acknowledge) => {
		console.log("LEAVE ROOM EVENT RECEIVED:", socket.id);

		const user = getUser(socket.id);

		if (!user) {
			console.log("USER NOT FOUND:", socket.id);

			if (typeof acknowledge === "function") {
				acknowledge({ success: false, message: "User not found" });
			}
			return;
		}

		const roomId = user.roomId;

		console.log("USER BEFORE REMOVAL:", user);

		removeUser(socket.id);

		const updatedUsers = getUsersInRoom(roomId);

		console.log("UPDATED USERS AFTER LEAVING:", updatedUsers);

		// Update participant list for everyone in this room
		io.to(roomId).emit("allUsers", updatedUsers);

		socket.leave(roomId);

		console.log("USER LEFT ROOM:", roomId);

		if (typeof acknowledge === "function") {
			acknowledge({ success: true });
		}
	});

	socket.on("disconnect", () => {
		const user = getUser(socket.id);

		if (user) {
			removeUser(socket.id);

			// Get the updated list of users in this room
			const updatedUsers = getUsersInRoom(user.roomId);

			// Send updated participants list to remaining users
			io.to(user.roomId).emit("allUsers", updatedUsers);

			// Notify remaining users that someone left
			socket.broadcast.to(user.roomId).emit(
				"userLeftMessageBroadcasted",
				{
					email: user.email,
					userId: user.userId,
				}
			);

			console.log(`${user.email} disconnected from room ${user.roomId}`);
		}
	});
});

const port = process.env.PORT || 5000;

server.listen(port, () =>
	console.log("server is running on http://localhost:5000")
);
