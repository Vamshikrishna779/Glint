import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Link2, Monitor, History, Smartphone, LogOut, Menu, X, Radio, Activity, ArrowRight } from 'lucide-react';
import { useSession } from '../contexts/SessionContext';

const Layout = ({ children }) => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Join Session', path: '/join', icon: Link2 },
        { name: 'Share Screen', path: '/share', icon: Monitor },
        { name: 'History', path: '/history', icon: History },
        { name: 'Devices', path: '/devices', icon: Smartphone },
    ];

    const { sharing, broadcastingRoomId, viewingRoomId } = useSession();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'transparent', flexDirection: 'column' }}>
            {/* Session Banner */}
            {(sharing || viewingRoomId) && (
                <div style={{
                    background: sharing ? 'rgba(52, 199, 89, 0.9)' : 'rgba(55, 114, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    padding: '8px 24px',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '20px',
                    position: 'sticky',
                    top: 0,
                    zIndex: 2000,
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {sharing ? <Radio size={16} className="pulse" /> : <Activity size={16} />}
                        <span>{sharing ? `BROADCASTING: ${broadcastingRoomId}` : `WATCHING: ${viewingRoomId}`}</span>
                    </div>
                    <Link
                        to={sharing ? '/share' : `/viewer/${viewingRoomId}`}
                        style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '100px' }}
                    >
                        Return to Session <ArrowRight size={14} />
                    </Link>
                </div>
            )}

            <div style={{ display: 'flex', flex: 1 }}>
                {/* Mobile Overlay */}
                {isMobileMenuOpen && (
                    <div
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                            position: 'fixed',
                            inset: 0,
                            background: 'rgba(0,0,0,0.5)',
                            backdropFilter: 'blur(4px)',
                            zIndex: 998
                        }}
                    />
                )}

                {/* Mobile Header */}
                <header className="glass mobile-only-header" style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '20px', // Fallback
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 20px',
                    zIndex: 997,
                    borderRadius: 0,
                    borderTop: 'none',
                    borderLeft: 'none',
                    borderRight: 'none',
                    visibility: 'hidden'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src="/src/assets/logo.svg" alt="Glint Logo" style={{ width: '32px', height: '32px' }} />
                        <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>Glint</span>
                    </div>
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        style={{ background: 'transparent', border: 'none', color: '#fff' }}
                    >
                        <Menu size={24} />
                    </button>
                </header>

                {/* Sidebar */}
                <aside
                    className={`glass sidebar ${isMobileMenuOpen ? 'open' : ''}`}
                    style={{
                        width: 'var(--sidebar-width)',
                        height: 'calc(100vh - 40px)',
                        margin: '20px',
                        padding: '30px 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        position: 'fixed',
                        transition: 'transform 0.3s ease',
                        zIndex: 1001
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', paddingLeft: '8px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img src="/src/assets/logo.svg" alt="Glint Logo" style={{ width: '36px', height: '36px' }} />
                            <div>
                                <h1 style={{ fontSize: '1.4rem', fontWeight: 700, lineHeight: 1 }}>Glint</h1>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>Enterprise V2.0</p>
                            </div>
                        </div>
                        <button
                            className="mobile-close"
                            onClick={() => setIsMobileMenuOpen(false)}
                            style={{ background: 'transparent', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{
                                        textDecoration: 'none',
                                        color: isActive ? '#fff' : 'var(--text-dim)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '12px',
                                        padding: '12px 14px',
                                        borderRadius: '12px',
                                        background: isActive ? 'rgba(55, 114, 255, 0.1)' : 'transparent',
                                        transition: 'all 0.2s ease',
                                        border: isActive ? '1px solid rgba(55, 114, 255, 0.2)' : '1px solid transparent'
                                    }}
                                >
                                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                                    <span style={{ fontWeight: isActive ? 600 : 400, fontSize: '0.95rem' }}>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div style={{ marginTop: 'auto', padding: '16px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '14px', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                            <div style={{ width: '8px', height: '8px', background: '#34c759', borderRadius: '50%' }}></div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dim)' }}>SERVER ONLINE</span>
                        </div>
                        <button style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '10px',
                            background: 'rgba(255, 59, 48, 0.1)',
                            color: '#ff3b30',
                            fontSize: '0.85rem',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px'
                        }}>
                            <LogOut size={14} /> Log Out
                        </button>
                    </div>
                </aside>

                <main className="main-content" style={{ marginLeft: 'calc(var(--sidebar-width) + 40px)', flex: 1, padding: '40px' }}>
                    <div className="animate-in" style={{ width: '100%', maxWidth: '1200px' }}>
                        {children}
                    </div>
                </main>
            </div>

            <style>{`
                .pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
                @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
                @media (max-width: 1024px) {
                    .mobile-only-header { visibility: visible !important; }
                    .sidebar { 
                        position: fixed !important; 
                        margin: 0 !important; 
                        height: 100vh !important; 
                        border-radius: 0 !important;
                        transform: translateX(-100%);
                        width: 280px !important;
                    }
                    .sidebar.open { transform: translateX(0); }
                    .mobile-close { display: block !important; }
                    .main-content { margin-left: 0 !important; padding-top: 80px !important; }
                }
                @media (min-width: 1025px) {
                    .mobile-close { display: none !important; }
                }
            `}</style>
        </div>
    );
};

export default Layout;
