import React, { useState, useEffect } from 'react';
import { Smartphone, Plus, ShieldCheck, HelpCircle } from 'lucide-react';

const Devices = () => {
    const [devices] = useState(() => {
        const local = localStorage.getItem('glint_devices');
        if (local) {
            try {
                return JSON.parse(local);
            } catch (e) {
                console.error('Error parsing devices', e);
            }
        }
        return [];
    });

    useEffect(() => {
        // Hydration or background updates if needed
    }, []);

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto' }} className="animate-in">
            <header style={{ marginBottom: '40px', display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h2 style={{ fontSize: '2.4rem', fontWeight: 700 }}>My Devices</h2>
                    <p style={{ color: 'var(--text-dim)', marginTop: '4px' }}>List of authorized devices for secure pairing.</p>
                </div>
                <button className="btn btn-primary">
                    <Plus size={18} /> Pair New Device
                </button>
            </header>

            {devices.length === 0 ? (
                <div className="glass" style={{ padding: '80px 40px', textAlign: 'center' }}>
                    <div style={{ width: '96px', height: '96px', background: 'rgba(255,255,255,0.02)', borderRadius: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px' }}>
                        <Smartphone size={48} color="var(--text-dim)" opacity={0.5} />
                    </div>
                    <h3 style={{ fontSize: '1.6rem', marginBottom: '12px' }}>No Linked Devices</h3>
                    <p style={{ color: 'var(--text-dim)', fontSize: '1rem', maxWidth: '440px', margin: '0 auto 40px', lineHeight: 1.6 }}>
                        Authorized devices will appear here once you pair them with your Glint Pro account.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                        <button className="btn btn-secondary">
                            <HelpCircle size={18} /> Pairing Guide
                        </button>
                    </div>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
                    {devices.map((device) => (
                        <div key={device.id} className="glass glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <Smartphone size={32} color="var(--primary)" />
                                {device.active && (
                                    <span style={{ background: 'rgba(52, 199, 89, 0.1)', color: '#34c759', padding: '6px 12px', borderRadius: '100px', fontSize: '0.7rem', fontWeight: 800 }}>ACTIVE</span>
                                )}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '4px' }}>{device.name}</h3>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Last sync: {device.lastSeen}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="glass" style={{ marginTop: '48px', padding: '32px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '32px', background: 'rgba(55, 114, 255, 0.04)', borderColor: 'rgba(55, 114, 255, 0.15)' }}>
                <div style={{ width: '64px', height: '64px', background: 'rgba(55, 114, 255, 0.1)', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShieldCheck size={32} color="var(--primary)" />
                </div>
                <div style={{ flex: 1, minWidth: '300px' }}>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>System Security</h4>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>
                        All paired devices use unique, hardware-encrypted tokens. Revoking a device will instantly kill all its active session keys.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Devices;
