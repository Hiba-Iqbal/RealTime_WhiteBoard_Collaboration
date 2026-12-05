# Real-Time Collaborative Whiteboard

A real-time collaborative whiteboard application built with **React, Node.js, Express, Socket.IO, and Firebase Authentication**. Multiple users can create or join shared rooms, collaborate on a live HTML5/Rough.js canvas, and communicate through instant room chat.

> **Live Demo:** [white-board-collaboration.vercel.app](https://vercel.app)


---

## Key Features

### Authentication & Room Management
* **Secure Authentication:** User registration, login, and session persistence powered by Firebase Authentication (Email & Password).
* **Role-Based Rooms:** Create a room with a unique Room ID as a **Host** or join an existing session as a **Guest**.
* **Live Presence Tracking:** Real-time participant list with user avatars, host/guest badges, and automatic cleanup on disconnect.

### Real-Time Whiteboard & Chat
* **Interactive Drawing Tools:** Pencil, Line, and Rectangle tools powered by HTML5 Canvas and Rough.js.
* **Canvas Controls:** Color picker, Undo/Redo history stack, and instant Clear Canvas broadcast for the room host.
* **Live Room Chat:** Real-time messaging with sender identification, timestamps, and auto-scroll to the latest message.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js, React Router DOM, CSS Modules, HTML5 Canvas API, Rough.js, Socket.IO Client, React Avatar, React Modal |
| **Backend** | Node.js, Express.js, Socket.IO |
| **Authentication** | Firebase Authentication |

---

## System Architecture

The application follows an event-driven client-server architecture. Firebase handles user identity, while the Node.js/Express server manages in-memory room state and relays canvas strokes and chat messages bidirectionally over WebSockets.

```text
                 Realtime Whiteboard App
                           |
              +------------+------------+

              |                         |
          Frontend                   Backend
           React.js                Node.js + Express

              |                         |
       Firebase Auth              Socket.IO Server

              |                         |
       +------+------+          +-------+--------+

       |             |          |       |        |
    Whiteboard     Chat       Rooms   Drawing   Messages

       |             |          |       |        |
       +-------------+----------+-------+--------+
                    Real-Time
                  Collaboration
```

### Socket.IO Events Reference

| Event | Direction | Description |
| :--- | :--- | :--- |
| `UserJoined` | Client -> Server | Registers a user into a specific `roomId` as host or guest. |
| `UserIsJoined` | Server -> Client | Confirms room entry and sends current participant state. |
| `allUsers` | Server -> Room | Broadcasts the updated participant list to all room members. |
| `drawing` | Client -> Server | Sends canvas stroke/shape data from the active drawer. |
| `drawingResponse` | Server -> Room | Broadcasts drawing updates to other connected clients in real time. |
| `clearCanvas` | Bidirectional | Clears the shared whiteboard across all clients in the room. |
| `message` | Client -> Server | Submits a new chat message to the room. |
| `messageResponse` | Server -> Room | Delivers chat messages with sender info to room participants. |
| `leaveRoom` | Client -> Server | Handles intentional room exit and updates active users. |
| `disconnect` | System | Cleans up user state when a client closes or loses connection. |

---

## Project Structure

```text
RealTime_WhiteBoard_Collaboration/
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Canva/
│   │   │   ├── Chat/
│   │   │   ├── CreateRoomModal/
│   │   │   ├── JoinRoomModal/
│   │   │   ├── Login/
│   │   │   └── Register/
│   │   ├── Pages/
│   │   │   ├── Home/
│   │   │   ├── LandingPage/
│   │   │   └── WhiteBoard/
│   │   ├── Firebase/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── Backend/
│   ├── utils/
│   │   └── users.js
│   ├── server.js
│   └── package.json
└── README.md
```

---

## Getting Started (Local Setup)

### Prerequisites
* Node.js (v16+ recommended) and npm
* A Firebase project with **Email/Password Authentication** enabled

### 1. Clone the Repository
```bash
git clone https://github.com/Hiba-Iqbal/RealTime_WhiteBoard_Collaboration.git
cd RealTime_WhiteBoard_Collaboration
```

### 2. Start the Backend Server
```bash
cd Backend
npm install
node server.js
```
The backend server will start on `http://localhost:5000`.

### 3. Configure & Start the Frontend
Open a second terminal:
```bash
cd Frontend
npm install --legacy-peer-deps
```
Ensure your Firebase config is set in `Frontend/src/Firebase/Firebase.js`, and optionally create a `.env` file in `Frontend/`:
```env
REACT_APP_BACKEND_URL=http://localhost:5000
```
Start the React app:
```bash
npm start
```
The application will open at `http://localhost:3000`.

---

## Future Improvements
* Persist whiteboard snapshots and chat history using PostgreSQL or MongoDB.
* Add multi-user simultaneous drawing permissions toggled by the host.
* Export whiteboard canvas as PNG/PDF.
* Mobile touch-screen drawing support.
