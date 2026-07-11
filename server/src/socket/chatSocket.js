export function registerChatSocket(io, socket) {
  socket.on('chat:join', ({ roomCode }) => {
    socket.join(`chat:${roomCode.toUpperCase()}`);
  });

  socket.on('chat:message', ({ roomCode, message }) => {
    if (!message?.trim()) return;

    io.to(`chat:${roomCode.toUpperCase()}`).emit('chat:message', {
      userId: socket.user.id,
      username: socket.user.username,
      message: message.trim(),
      timestamp: new Date().toISOString(),
    });
  });
}
