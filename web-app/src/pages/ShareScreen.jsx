import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Radio, Monitor, Users, Copy, Square, Check, Lock, QrCode, Activity } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { useSession } from '../contexts/SessionContext';

const ShareScreen = () => {
    const { roomId: paramRoomId } = useParams();
    const [roomId, setRoomId] = useState(() => paramRoomId || 'GL-' + Math.floor(1000 + Math.random() * 9000));
    const [copied, setCopied] = useState(false);
    const [showQR, setShowQR] = useState(false);
    const [elapsed, setElapsed] = useState('00:00:00');

    const {
        sharing,
        startBroadcast,
        stopBroadcast,
        viewerCount,
        startTime,
        broadcastingRoomId
    } = useSession();

    const displayRoomId = sharing && broadcastingRoomId ? broadcastingRoomId : roomId;
    const joinUrl = `${window.location.origin}/viewer/${displayRoomId}`;

    useEffect(() => {
        let interval;
        if (sharing && startTime) {
            interval = setInterval(() => {
                const diff = Math.floor((Date.now() - startTime) / 1000);
                const h = Math.floor(diff / 3600).toString().padStart(2, '0');
                const m = Math.floor((diff % 3600) / 60).toString().padStart(2, '0');
                const s = (diff % 60).toString().padStart(2, '0');
                setElapsed(`${h}:${m}:${s}`);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [sharing, startTime]);

    const handleStart = async () => {
        try {
            await startBroadcast(roomId);
        } catch (err) {
            alert(err.message);
        }
    };

    const copyRoomId = () => {
        navigator.clipboard.writeText(roomId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }} className="animate-in">
            <header style={{ marginBottom: '32px', display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '2.4rem', fontWeight: 700 }}>Broadcast Center</h2>
                    <p style={{ color: 'var(--text-dim)', marginTop: '4px' }}>Securely cast your screen to anyone, anywhere.</p>
                </div>
                {sharing && (
                    <div className="glass" style={{ padding: '10px 20px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '12px', border: '1px solid rgba(52, 199, 89, 0.3)' }}>
                        <div style={{ width: '10px', height: '10px', background: '#34c759', borderRadius: '50%', boxShadow: '0 0 10px rgba(52,199,89,0.5)' }}></div>
                        <span style={{ fontWeight: 700, fontSize: '0.85rem', color: '#34c759', letterSpacing: '0.05em' }}>LIVE BROADCAST</span>
                        <span style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '12px', color: '#fff', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{elapsed}</span>
                    </div>
                )}
            </header>

            <div className="glass" style={{ padding: '0', overflow: 'hidden' }}>
                {!sharing ? (
                    <div style={{ padding: '60px 40px', textAlign: 'center' }}>
                        <div style={{ width: '84px', height: '84px', background: 'rgba(55, 114, 255, 0.1)', borderRadius: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
                            <Radio size={42} color="var(--primary)" />
                        </div>
                        <h3 style={{ fontSize: '1.8rem', marginBottom: '16px' }}>Ready to Broadcast?</h3>
                        <p style={{ color: 'var(--text-dim)', marginBottom: '32px', maxWidth: '440px', margin: '0 auto 40px', lineHeight: 1.6 }}>
                            You will generate a unique room code. Share it with your viewers so they can join your secure session.
                        </p>

                        <div style={{ marginBottom: '40px' }}>
                            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px' }}>Your Secure Room ID</div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                                <div className="glass" style={{ display: 'inline-flex', alignItems: 'center', gap: '16px', padding: '12px 24px', borderRadius: '16px', background: 'rgba(0,0,0,0.2)' }}>
                                    <span style={{ fontSize: '1.8rem', fontWeight: 800, letterSpacing: '0.1em', color: 'var(--primary)' }}>{roomId}</span>
                                    <button onClick={() => setRoomId('GL-' + Math.floor(1000 + Math.random() * 9000))} className="btn btn-secondary" style={{ padding: '8px 12px', minWidth: 'auto' }}>
                                        New
                                    </button>
                                </div>

                                <button
                                    onClick={() => setShowQR(!showQR)}
                                    className="btn btn-secondary"
                                    style={{ fontSize: '0.85rem', padding: '10px 20px', gap: '8px' }}
                                >
                                    <QrCode size={18} /> {showQR ? 'Hide QR Code' : 'Show Pairing QR'}
                                </button>

                                {showQR && (
                                    <div className="animate-in" style={{ padding: '24px', background: '#fff', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.4)', marginTop: '8px' }}>
                                        <QRCodeCanvas value={joinUrl} size={180} level="H" includeMargin={true} />
                                        <p style={{ color: '#000', fontSize: '0.75rem', fontWeight: 700, marginTop: '12px', opacity: 0.6 }}>SCAN TO JOIN SESSION</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center' }}>
                            <button onClick={handleStart} className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                                <Monitor size={20} /> Start Sharing Now
                            </button>
                        </div>
                    </div>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ padding: '48px 40px' }}>
                            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Transmission Active</div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '32px' }}>Room: {roomId}</h3>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px', marginBottom: '40px', background: 'rgba(0,0,0,0.2)', padding: '32px', borderRadius: '24px' }}>
                                <div>
                                    <div style={{ color: 'var(--primary)', marginBottom: '8px' }}><Users size={24} style={{ margin: '0 auto' }} /></div>
                                    <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>{viewerCount}</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Active Viewers</p>
                                </div>
                                <div style={{ borderLeft: '1px solid var(--glass-border)', borderRight: '1px solid var(--glass-border)' }}>
                                    <div style={{ color: 'var(--primary)', marginBottom: '8px' }}><Activity size={24} style={{ margin: '0 auto' }} /></div>
                                    <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>4K</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Stream Quality</p>
                                </div>
                                <div>
                                    <div style={{ color: 'var(--primary)', marginBottom: '8px' }}><Lock size={24} style={{ margin: '0 auto' }} /></div>
                                    <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>SSL</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', fontWeight: 600 }}>Connection</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                                <button
                                    onClick={copyRoomId}
                                    className="btn btn-primary"
                                    style={{ padding: '14px 28px', background: copied ? '#34c759' : 'var(--primary)' }}
                                >
                                    {copied ? <Check size={18} /> : <Copy size={18} />}
                                    {copied ? 'Copied Room ID' : 'Copy Room ID'}
                                </button>
                                <button onClick={stopBroadcast} className="btn btn-secondary" style={{ color: '#ff3b30' }}>
                                    <Square size={18} fill="#ff3b30" /> Stop Sharing
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <p style={{ textAlign: 'center', marginTop: '32px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                Broadcasting will stop automatically if you close this tab or your device disconnects.
            </p>
        </div>
    );
};

export default ShareScreen;
