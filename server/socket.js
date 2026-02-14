const rooms = require('./rooms');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('[Server] User connected:', socket.id);

        socket.on('join-room', (roomId) => {
            socket.join(roomId);
            rooms.createRoom(roomId);
            rooms.joinRoom(roomId, socket.id);

            // Notify others in the room
            socket.to(roomId).emit('user-joined', socket.id);

            console.log(`[Server] User ${socket.id} joined room ${roomId}`);
        });

        socket.on('signal', (payload) => {
            if (!payload.to) return;

            // Log signal type for debugging (safely)
            const type = payload.signal && payload.signal.type
                ? payload.signal.type
                : (payload.signal && payload.signal.candidate ? 'candidate' : 'unknown');

            console.log(`[Server] Signal: ${socket.id} -> ${payload.to} (${type})`);

            // Forward signal to the specific target
            io.to(payload.to).emit('signal', {
                from: socket.id,
                signal: payload.signal
            });
        });

        socket.on('disconnecting', () => {
            for (const room of socket.rooms) {
                if (room !== socket.id) {
                    socket.to(room).emit('user-left', socket.id);
                }
            }
        });

        socket.on('disconnect', () => {
            console.log('[Server] User disconnected:', socket.id);
            rooms.leaveAllRooms(socket.id);
        });
    });
};
