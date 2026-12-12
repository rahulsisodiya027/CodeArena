# ðŸš€ CodeArena â€” Real-Time Collaborative Coding Platform

CodeArena is a web-based collaborative coding platform that allows multiple users to write, edit, and execute code together in real time.

It combines a React frontend, Node.js backend, Monaco Editor, Yjs synchronization, MongoDB persistence, and a self-hosted Piston code execution engine.

## âœ¨ Features

- **Real-Time Collaboration:** Multiple users can edit code simultaneously.
- **Coding Rooms:** Create or join rooms using unique room IDs.
- **Monaco Editor:** Powerful code editor with syntax highlighting.
- **Code Execution:** Compile and execute C++ programs using Piston.
- **Standard Input:** Support for custom program input.
- **Execution Results:** Display program output, compilation errors, and runtime errors.
- **MongoDB Integration:** Store and retrieve coding room data.
- **WebSocket Communication:** Synchronize code changes using Yjs.

## ðŸ› ï¸ Tech Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Code Editor | Monaco Editor |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Real-Time Collaboration | Yjs, y-websocket |
| Code Execution | Piston, Docker |
| Communication | WebSockets, Socket.IO |
| Version Control | Git, GitHub |

## ðŸ“ Project Structure

```text
CodeArena/
â”œâ”€â”€ client/
â”œâ”€â”€ server/
â”œâ”€â”€ collaboration-server/
â””â”€â”€ README.md
```

## âš™ï¸ Getting Started

### Prerequisites

- Node.js and npm
- Git
- Docker Desktop
- MongoDB Atlas account or local MongoDB instance

### 1. Clone the Repository

```bash
git clone https://github.com/rahulsisodiya027/CodeArena.git
cd CodeArena
```

### 2. Install Dependencies

Frontend:

```bash
cd client
npm install
```

Backend:

```bash
cd ../server
npm install
```

Collaboration server:

```bash
cd ../collaboration-server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Never upload your `.env` file or expose database credentials.

### 4. Start MongoDB

Make sure your MongoDB instance or Atlas cluster is accessible.

### 5. Start the Backend

Open a terminal:

```bash
cd server
node server.js
```

Backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 6. Start the Collaboration Server

Open another terminal:

```bash
cd collaboration-server
npx y-websocket
```

WebSocket server:

`ws://localhost:1234`

### 7. Start Piston

Run your Piston Docker service separately.

The Piston API should be accessible at:

`http://localhost:2000`

Ensure the C++ GCC 10.2.0 runtime is installed.

### 8. Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open:

`http://localhost:5173`

You can open the application in multiple browser windows to test real-time collaboration.

## ðŸ§ª Code Execution

CodeArena communicates with the self-hosted Piston API through its backend.

Current configuration:

- Language: C++
- Compiler: GCC
- Version: 10.2.0
- Execution service: Piston
- API endpoint: `/api/execute`

The backend handles compilation results, program output, runtime errors, and execution failures.

## ðŸ”® Future Improvements

- Support additional programming languages.
- Implement user authentication.
- Add participant lists and room management.
- Improve execution security and resource limits.
- Add collaborative chat.
- Deploy the complete application.

## ðŸ‘¨â€ðŸ’» Author

**Rahul Sisodiya**

B.Tech Electrical Engineering
Indian Institute of Technology Bhilai

GitHub: [rahulsisodiya027](https://github.com/rahulsisodiya027)

---

â­ If you find CodeArena interesting, consider starring the repository!
