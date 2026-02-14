import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import Peer from 'simple-peer';
import { joinRoom as emitJoin, onUserJoined, offUserJoined, onSignal, offSignal, sendSignal } from '../webrtc/signaling';

const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
    const [sharing, setSharing] = useState(false);
    const [viewingRoomId, setViewingRoomId] = useState(null);
    const [broadcastingRoomId, setBroadcastingRoomId] = useState(null);
    const [stream, setStream] = useState(null);
    const [remoteStream, setRemoteStream] = useState(null);
    const [viewerCount, setViewerCount] = useState(0);
    const [startTime, setStartTime] = useState(null);

    const streamRef = useRef(null);
    const peersRef = useRef({});

    const stopBroadcast = useCallback(() => {
        console.log('[Web-Broadcaster] Stopping...');
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
        }

        const handlers = peersRef.current._handlers;
        if (handlers) {
            offUserJoined(handlers.userJoinedHandler);
            offSignal(handlers.signalHandler);
        }

        Object.keys(peersRef.current).forEach(key => {
            if (key !== '_handlers' && key !== '_viewHandler' && peersRef.current[key] && peersRef.current[key].destroy) {
                peersRef.current[key].destroy();
            }
        });

        peersRef.current = {};
        streamRef.current = null;
        setStream(null);
        setSharing(false);
        setBroadcastingRoomId(null);
        setStartTime(null);
        setViewerCount(0);
    }, []);

    const startBroadcast = useCallback(async (roomId) => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
            throw new Error("Screen sharing not supported or blocked (requires HTTPS or localhost)");
        }

        try {
            console.log('[Web-Broadcaster] Starting capture for:', roomId);
            const screenStream = await navigator.mediaDevices.getDisplayMedia({
                video: { cursor: 'always' },
                audio: true
            });

            streamRef.current = screenStream;
            setStream(screenStream);
            setBroadcastingRoomId(roomId);
            setSharing(true);
            setStartTime(Date.now());

            emitJoin(roomId);

            const userJoinedHandler = (userId) => {
                console.log('[Web-Broadcaster] New viewer detected:', userId);
                const peer = new Peer({
                    initiator: true,
                    trickle: true,
                    stream: screenStream,
                    config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] }
                });

                peer.on('signal', (signal) => {
                    console.log('[Web-Broadcaster] Local signal generated for viewer:', userId, signal.type || 'candidate');
                    sendSignal(userId, signal);
                });

                peer.on('connect', () => console.log('[Web-Broadcaster] Peer CONNECTED to:', userId));
                peer.on('error', err => console.error('[Web-Broadcaster] Peer error with viewer:', userId, err));

                peersRef.current[userId] = peer;
                setViewerCount(Object.keys(peersRef.current).filter(k => !k.startsWith('_')).length);
            };

            const signalHandler = ({ from, signal }) => {
                console.log(`[Web-Broadcaster] Received signal from ${from}:`, signal.type || (signal.candidate ? 'candidate' : 'sdp'));
                const pc = peersRef.current[from];
                if (pc) {
                    // Normalize candidate for simple-peer
                    if (signal.candidate && !signal.sdpMid && !signal.type) {
                        pc.signal(signal.candidate);
                    } else {
                        pc.signal(signal);
                    }
                }
            };

            onUserJoined(userJoinedHandler);
            onSignal(signalHandler);

            screenStream.getVideoTracks()[0].onended = () => {
                console.log('[Web-Broadcaster] Capture track ended manually');
                stopBroadcast();
            };

            peersRef.current._handlers = { userJoinedHandler, signalHandler };

        } catch (err) {
            console.error('[Web-Broadcaster] Error:', err);
            throw err;
        }
    }, [stopBroadcast]);

    const stopViewing = useCallback(() => {
        console.log('[Web-Viewer] Stopping...');
        if (peersRef.current._viewHandler) {
            offSignal(peersRef.current._viewHandler);
        }

        Object.keys(peersRef.current).forEach(key => {
            if (key !== '_handlers' && key !== '_viewHandler' && peersRef.current[key] && peersRef.current[key].destroy) {
                peersRef.current[key].destroy();
            }
        });

        peersRef.current = {};
        setViewingRoomId(null);
        setRemoteStream(null);
    }, []);

    const startViewing = useCallback((roomId) => {
        console.log('[Web-Viewer] Joining room:', roomId);
        setViewingRoomId(roomId);
        emitJoin(roomId);

        const signalHandler = ({ from, signal }) => {
            console.log(`[Web-Viewer] Received signal from ${from}:`, signal.type || (signal.candidate ? 'candidate' : 'sdp'));

            if (signal.type === 'offer') {
                if (peersRef.current[from]) {
                    console.log('[Web-Viewer] Replacing existing peer for:', from);
                    peersRef.current[from].destroy();
                }

                const peer = new Peer({
                    initiator: false,
                    trickle: true,
                    config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] }
                });

                peer.on('signal', (data) => {
                    console.log('[Web-Viewer] Generating signal for broadcaster:', data.type || 'candidate');
                    sendSignal(from, data);
                });

                peer.on('stream', (remote) => {
                    console.log('[Web-Viewer] REMOTE STREAM ACTIVE! Setting video source...');
                    setRemoteStream(remote);
                });

                peer.on('connect', () => console.log('[Web-Viewer] Peer CONNECTED to broadcaster!'));
                peer.on('error', err => console.error('[Web-Viewer] Peer error with broadcaster:', err));

                peer.signal(signal);
                peersRef.current[from] = peer;
            } else if (peersRef.current[from]) {
                if (signal.candidate && !signal.sdpMid && !signal.type) {
                    peersRef.current[from].signal(signal.candidate);
                } else {
                    peersRef.current[from].signal(signal);
                }
            }
        };

        onSignal(signalHandler);
        peersRef.current._viewHandler = signalHandler;
    }, []);

    return (
        <SessionContext.Provider value={{
            sharing, viewingRoomId, broadcastingRoomId, stream, remoteStream,
            viewerCount, startTime, startBroadcast, stopBroadcast, startViewing, stopViewing
        }}>
            {children}
        </SessionContext.Provider>
    );
};

export const useSession = () => useContext(SessionContext);
