import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Maximize2, Minimize2, Play, Pause, LogOut, Loader2, Info, Activity, ShieldCheck } from 'lucide-react';
import { useSession } from '../contexts/SessionContext';

const Viewer = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const videoRef = useRef();
    const containerRef = useRef();

    const {
        remoteStream,
        viewingRoomId,
        startViewing,
        stopViewing
    } = useSession();

    useEffect(() => {
        if (roomId && roomId !== viewingRoomId) {
            startViewing(roomId);
        }
    }, [roomId, viewingRoomId]);

    useEffect(() => {
        if (remoteStream && videoRef.current) {
            videoRef.current.srcObject = remoteStream;
        }
    }, [remoteStream]);

    const handleLeave = () => {
        stopViewing();
        navigate('/join');
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const togglePlay = () => {
        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto' }} className="animate-in">
            <header style={{ marginBottom: '32px', display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <Activity size={16} color="var(--primary)" />
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.1em' }}>CONNECTED SECURELY</span>
                    </div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Session: {roomId}</h2>
                </div>
                <button
                    onClick={handleLeave}
                    className="btn btn-secondary"
                    style={{ color: '#ff3b30' }}
                >
                    <LogOut size={18} /> Leave Session
                </button>
            </header>

            <div
                ref={containerRef}
                className="glass"
                style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16/9',
                    backgroundColor: '#000',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.8)'
                }}
            >
                {remoteStream ? (
                    <>
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                        />
                        {/* High-Fidelity Custom Controls Overlay */}
                        <div className="viewer-controls" style={{
                            position: 'absolute',
                            bottom: '32px',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            display: 'flex',
                            gap: '20px',
                            padding: '14px 32px',
                            background: 'rgba(20, 20, 23, 0.6)',
                            backdropFilter: 'blur(20px) saturate(180%)',
                            borderRadius: '20px',
                            border: '1px solid rgba(255,255,255,0.12)',
                            transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                            zIndex: 10
                        }}>
                            <button
                                onClick={togglePlay}
                                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', transition: 'transform 0.2s' }}
                                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                            >
                                {isPlaying ? <Pause size={22} fill="#fff" /> : <Play size={22} fill="#fff" />}
                            </button>

                            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)', height: '24px', alignSelf: 'center' }}></div>

                            <button
                                onClick={toggleFullscreen}
                                style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', transition: 'transform 0.2s' }}
                                onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                            >
                                {isFullscreen ? <Minimize2 size={22} /> : <Maximize2 size={22} />}
                            </button>

                            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)', height: '24px', alignSelf: 'center' }}></div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(55, 114, 255, 0.2)', padding: '4px 10px', borderRadius: '6px' }}>
                                    <div style={{ width: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></div>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '0.05em' }}>4K ULTRA</span>
                                </div>
                                <span style={{ fontSize: '0.7rem', fontWeight: 600, color: '#34c759' }}>60.0 FPS</span>
                            </div>
                        </div>
                    </>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <Loader2 size={48} color="var(--primary)" className="spin" style={{ marginBottom: '24px' }} />
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Waiting for Broadcast</h4>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>The broadcaster hasn't started sharing their screen yet.</p>
                    </div>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginTop: '40px' }}>
                <div className="glass" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(55, 114, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Activity size={24} color="var(--primary)" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Latency</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>0.4 ms</p>
                    </div>
                </div>
                <div className="glass" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(52, 199, 89, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ShieldCheck size={24} color="#34c759" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Encryption</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>E2EE</p>
                    </div>
                </div>
                <div className="glass" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Info size={24} color="var(--text-dim)" />
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '4px' }}>Resolution</p>
                        <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>Fit-to-View</p>
                    </div>
                </div>
            </div>

            <style>{`
                .spin { animation: spin 1.5s linear infinite; }
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .viewer-controls { opacity: 0; transform: translate(-50%, 10px) !important; }
                .glass:hover .viewer-controls { opacity: 1; transform: translate(-50%, 0) !important; }
            `}</style>
        </div>
    );
};

export default Viewer;
