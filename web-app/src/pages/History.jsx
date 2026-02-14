import React, { useState, useEffect } from 'react';
import { History as HistoryIcon, Search, Calendar, Download, Trash2, SlidersHorizontal, MonitorOff } from 'lucide-react';

const History = () => {
    const [history, setHistory] = useState(() => {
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

    const clearHistory = () => {
        if (window.confirm('Are you sure you want to clear your local session history?')) {
            localStorage.removeItem('glint_history');
            setHistory([]);
        }
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto' }} className="animate-in">
            <header style={{ marginBottom: '40px', display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '2.4rem', fontWeight: 700 }}>Session History</h2>
                    <p style={{ color: 'var(--text-dim)', marginTop: '4px' }}>Logs of all previous screen sharing and viewing sessions.</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn btn-secondary" disabled={history.length === 0}>
                        <Download size={18} /> Export Data
                    </button>
                    <button className="btn btn-secondary" style={{ color: '#ff3b30' }} onClick={clearHistory} disabled={history.length === 0}>
                        <Trash2 size={18} /> Clear
                    </button>
                </div>
            </header>

            <div className="glass" style={{ padding: '24px', marginBottom: '32px', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
                    <Search size={18} color="var(--text-dim)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input type="text" placeholder="Search by Room ID..." style={{ paddingLeft: '48px' }} />
                </div>
                <button className="btn btn-secondary">
                    <SlidersHorizontal size={18} /> Filters
                </button>
            </div>

            <div className="glass" style={{ padding: '0', overflow: 'hidden' }}>
                {history.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '100px 40px' }}>
                        <div style={{ width: '80px', height: '80px', background: 'rgba(255,255,255,0.02)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                            <MonitorOff size={40} color="var(--text-dim)" />
                        </div>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Empty Logs</h3>
                        <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>Start a broadcast or join a session to see your activity logs here.</p>
                        <div style={{ marginTop: '32px' }}>
                            <button className="btn btn-primary" onClick={() => window.location.href = '/share'}>Start First Session</button>
                        </div>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--glass-border)' }}>
                            <tr>
                                <th style={{ padding: '20px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Type</th>
                                <th style={{ padding: '20px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Room ID</th>
                                <th style={{ padding: '20px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Timestamp</th>
                                <th style={{ padding: '20px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Duration</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item) => (
                                <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '20px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(55, 114, 255, 0.1)' }}>
                                                <HistoryIcon size={16} color="var(--primary)" />
                                            </div>
                                            <span style={{ fontWeight: 600 }}>{item.type}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: '20px' }}>
                                        <code style={{ background: 'rgba(55, 114, 255, 0.05)', color: 'var(--primary)', padding: '6px 12px', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem' }}>{item.roomId}</code>
                                    </td>
                                    <td style={{ padding: '20px' }}>
                                        <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{item.date}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>{item.time}</p>
                                    </td>
                                    <td style={{ padding: '20px', color: 'var(--text-dim)' }}>{item.duration || '--'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default History;
