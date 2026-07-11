import 'dotenv/config';
import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';
import { socketAuthenticate } from './middleware/auth.js';
import { registerGameSocket } from './socket/gameSocket.js';
import { registerChatSocket } from './socket/chatSocket.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      credentials: true,
    },
  });

  io.use(socketAuthenticate);

  io.on('connection', (socket) => {
    console.log(`Player connected: ${socket.user.username}`);
    registerGameSocket(io, socket);
    registerChatSocket(io, socket);
  });

  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
