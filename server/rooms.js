const rooms = new Map();

module.exports = {
    createRoom: (roomId) => {
        if (!rooms.has(roomId)) {
            rooms.set(roomId, { users: [] });
        }
    },
    joinRoom: (roomId, userId) => {
        if (rooms.has(roomId)) {
            const room = rooms.get(roomId);
            if (!room.users.includes(userId)) {
                room.users.push(userId);
            }
        }
    },
    leaveRoom: (roomId, userId) => {
        if (rooms.has(roomId)) {
            const room = rooms.get(roomId);
            room.users = room.users.filter(id => id !== userId);
            if (room.users.length === 0) {
                rooms.delete(roomId);
            }
        }
    },
    getRoomUsers: (roomId) => {
        return rooms.get(roomId)?.users || [];
    },
    leaveAllRooms: (userId) => {
        rooms.forEach((room, roomId) => {
            room.users = room.users.filter(id => id !== userId);
            if (room.users.length === 0) {
                rooms.delete(roomId);
            }
        });
    }
};
