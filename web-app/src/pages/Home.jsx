import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Share2, Zap, Activity, Clock, ShieldCheck, Monitor, ChevronRight } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [sessions] = useState(() => {
        const local = localStorage.getItem('glint_history');
        if (local) {
            try {
                return JSON.parse(local);
            } catch (e) {
                console.error('Error parsing history', e);
            }
        }
        return [];
    });

    useEffect(() => {
        // Hydration or background updates if needed
    }, []);

    return (
        <div style={{ width: '100%' }}>
            <header style={{ marginBottom: '40px' }}>
                <h2 style={{ fontSize: '2.4rem', fontWeight: 700, marginBottom: '8px' }}>Dashboard</h2>
                <p style={{ color: 'var(--text-dim)' }}>Monitor your active broadcasts and global connection status.</p>
            </header>

            {/* Main Actions */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '48px' }}>
                <div className="glass glass-card" style={{ background: 'linear-gradient(135deg, rgba(55, 114, 255, 0.15), transparent)', border: '1px solid rgba(55, 114, 255, 0.3)' }}>
                    <div style={{ color: 'var(--primary)', marginBottom: '16px' }}><Share2 size={32} /></div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Start Broadcasting</h3>
                    <p style={{ color: 'var(--text-dim)', marginBottom: '24px', fontSize: '0.9rem' }}>Securely share your screen with zero-latency peer-to-peer technology.</p>
                    <button className="btn btn-primary" onClick={() => navigate('/share')}>Begin Session</button>
                </div>

                <div className="glass glass-card">
                    <div style={{ color: 'var(--text-main)', marginBottom: '16px' }}><Zap size={32} /></div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Join Session</h3>
                    <p style={{ color: 'var(--text-dim)', marginBottom: '24px', fontSize: '0.9rem' }}>Connect to an active remote stream using a unique Room ID code.</p>
                    <button className="btn btn-secondary" onClick={() => navigate('/join')}>Connect Now</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
                {/* Activity Section */}
                <section className="glass" style={{ padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <Activity size={20} color="var(--primary)" />
                            <h3 style={{ fontSize: '1.2rem' }}>Recent Activity</h3>
                        </div>
                        {sessions.length > 0 && (
                            <button onClick={() => navigate('/history')} style={{ background: 'transparent', color: 'var(--primary)', fontWeight: 600, border: 'none', cursor: 'pointer' }}>View All</button>
                        )}
                    </div>

                    {sessions.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px 0' }}>
                            <div style={{ opacity: 0.1, marginBottom: '20px' }}><Clock size={64} style={{ margin: '0 auto' }} /></div>
                            <p style={{ color: 'var(--text-dim)', fontSize: '1rem' }}>No recent sessions found.</p>
                            <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Your broadcast history will appear here once you start sharing.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {sessions.slice(0, 3).map(session => (
                                <div key={session.id} className="glass" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255,255,255,0.02)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                        <Monitor size={18} color="var(--text-dim)" />
                                        <div>
                                            <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>Room: {session.roomId}</p>
                                            <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{session.date} • {session.duration || 'Session ended'}</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} style={{ opacity: 0.3 }} />
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Global Protection */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <ShieldCheck size={24} color="var(--primary)" />
                        <div>
                            <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>Peer-to-Peer Privacy</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.5 }}>Connections are fully encrypted and direct between devices. Your data never touches our cloud.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
