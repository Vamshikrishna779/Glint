import io from 'socket.io-client';

const socket = io(window.location.origin);

socket.on('connect', () => console.log('[Socket] Connected to server! ID:', socket.id));
socket.on('connect_error', (err) => console.error('[Socket] Connection Error:', err));
socket.on('disconnect', (reason) => console.warn('[Socket] Disconnected:', reason));

export const joinRoom = (roomId) => {
    console.log('[Socket] Joining room:', roomId);
    socket.emit('join-room', roomId);
};

export const sendSignal = (to, signal) => {
    console.log('[Socket] Sending signal to:', to, signal.type || (signal.candidate ? 'candidate' : 'sdp'));
    socket.emit('signal', { to, signal });
};

export const onSignal = (callback) => {
    socket.on('signal', (data) => {
        console.log('[Socket] Signal received from:', data.from, data.signal.type || (data.signal.candidate ? 'candidate' : 'sdp'));
        callback(data);
    });
};

export const offSignal = (callback) => {
    socket.off('signal', callback);
};

export const onUserJoined = (callback) => {
    socket.on('user-joined', (userId) => {
        console.log('[Socket] User joined notification:', userId);
        callback(userId);
    });
};

export const offUserJoined = (callback) => {
    socket.off('user-joined', callback);
};

export const onUserLeft = (callback) => {
    socket.on('user-left', (userId) => {
        console.log('[Socket] User left notification:', userId);
        callback(userId);
    });
};

export const offUserLeft = (callback) => {
    socket.off('user-left', callback);
};

export default socket;
