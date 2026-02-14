import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link2, Shield, Zap, Globe } from 'lucide-react';

const JoinRoom = () => {
    const [roomId, setRoomId] = useState('');
    const navigate = useNavigate();

    const handleJoin = () => {
        if (roomId) {
            navigate(`/viewer/${roomId}`);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto' }} className="animate-in">
            <div className="glass" style={{ padding: '48px 32px', textAlign: 'center' }}>
                <div style={{ width: '72px', height: '72px', background: 'rgba(55, 114, 255, 0.1)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                    <Link2 size={36} color="var(--primary)" strokeWidth={2.5} />
                </div>

                <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>Join Session</h2>
                <p style={{ color: 'var(--text-dim)', marginBottom: '40px', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    Connect to a secure broadcast using the unique Room ID provided by the sender.
                </p>

                <div style={{ textAlign: 'left', marginBottom: '24px' }}>
                    <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', display: 'block' }}>Enter Room Code</label>
                    <input
                        type="text"
                        placeholder="e.g. GL-1234"
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                        style={{
                            textAlign: 'center',
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            letterSpacing: '0.15em',
                            padding: '16px',
                            textTransform: 'uppercase'
                        }}
                    />
                </div>

                <button
                    onClick={handleJoin}
                    className="btn btn-primary"
                    style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}
                    disabled={!roomId}
                >
                    Connect to Stream
                </button>

                <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid var(--glass-border)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <Zap size={18} color="var(--primary)" />
                        <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Fast Link</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <Shield size={18} color="var(--primary)" />
                        <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Encrypted</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                        <Globe size={18} color="var(--primary)" />
                        <p style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>Global P2P</p>
                    </div>
                </div>
            </div>

            <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                By joining, you agree to our <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Privacy Policy</a> and <a href="#" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Terms of Service</a>.
            </p>
        </div>
    );
};

export default JoinRoom;
