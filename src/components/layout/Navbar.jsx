import React, { useState } from 'react';
import { Shield, Bell, Moon, Sun, Globe, Search, User, LogOut, ChevronDown, Wrench, AlertTriangle, Menu } from 'lucide-react';
import { useAuth, OWNER_ROBOT_AVATAR } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useMachineData } from '../../context/MachineDataContext';

export default function Navbar({ onOpenNotifications, onNavigate, onOpenMobileSidebar }) {
  const { user, isOwner, logout } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const { currentLang, setLanguage, languages, activeLanguageObj, t } = useLanguage();
  const { stats, safetyEvents, machines, setSelectedMachineId } = useMachineData();

  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);

  const activeAlerts = safetyEvents.filter(s => s.status === 'Active');

  const handleSearch = (e) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (!q.trim()) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }

    const filtered = machines.filter(m => 
      m.name.toLowerCase().includes(q.toLowerCase()) || 
      m.id.toLowerCase().includes(q.toLowerCase()) ||
      m.type.toLowerCase().includes(q.toLowerCase())
    );
    setSearchResults(filtered);
    setSearchOpen(true);
  };

  return (
    <header style={{
      height: 'var(--header-height)',
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1rem',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Left: Mobile Hamburger Menu & Brand Tagline */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
        {/* Mobile Hamburger Menu Button (Visible only on < 768px) */}
        <button
          onClick={onOpenMobileSidebar}
          className="mobile-only"
          title="Open Navigation Menu"
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            padding: 0
          }}
        >
          <Menu style={{ width: '1.25rem', height: '1.25rem' }} />
        </button>

        <div 
          onClick={() => onNavigate(isOwner ? 'dashboard' : 'maintenance')} 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px rgba(2, 132, 199, 0.4)',
            flexShrink: 0
          }}>
            <Shield style={{ width: '1.15rem', height: '1.15rem' }} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              {t('brandName', 'ARAN')}
            </h1>
            <p style={{ fontSize: '0.625rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
              {t('tagline', 'Predict. Protect. Prevent.')}
            </p>
          </div>
        </div>

        {/* MSME Unit Badge */}
        <span style={{ display: 'none', marginLeft: '0.5rem', padding: '0.2rem 0.6rem', borderRadius: '4px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.6875rem', fontWeight: 500 }}>
          MSME Tier-1 Precision
        </span>
      </div>

      {/* Center Search Bar (Desktop only) */}
      <div style={{ position: 'relative', width: '320px', display: 'none' }} className="md:block">
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search style={{ position: 'absolute', left: '0.75rem', width: '1rem', height: '1rem', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearch}
            placeholder="Search machines, sensors, IDs..."
            className="sentinel-input"
            style={{ paddingLeft: '2.25rem', fontSize: '0.8125rem', height: '36px' }}
          />
        </div>

        {/* Search Results Dropdown */}
        {searchOpen && searchResults.length > 0 && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: '0.5rem',
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 50,
            overflow: 'hidden'
          }}>
            {searchResults.map(m => (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedMachineId(m.id);
                  if (isOwner) onNavigate('machine-details');
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                style={{
                  padding: '0.6rem 0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  borderBottom: '1px solid var(--border-color)',
                  fontSize: '0.8125rem'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <div>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{m.id}</span> • {m.name}
                </div>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  color: m.status === 'Critical' ? 'var(--color-critical)' : m.status === 'Warning' ? 'var(--color-warning)' : 'var(--color-healthy)'
                }}>
                  {m.status} ({m.healthScore}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Action Icons & User Control */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        
        {/* Language Selector Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setLangMenuOpen(!langMenuOpen)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.35rem 0.55rem',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            <Globe style={{ width: '0.9rem', height: '0.9rem', color: 'var(--color-primary)', flexShrink: 0 }} />
            <span style={{ maxWidth: '65px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {activeLanguageObj.nativeName}
            </span>
            <ChevronDown style={{ width: '0.75rem', height: '0.75rem', color: 'var(--text-muted)' }} />
          </button>

          {langMenuOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '0.5rem',
              width: '180px',
              maxHeight: '300px',
              overflowY: 'auto',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 50,
              padding: '0.25rem'
            }}>
              {languages.map(l => (
                <button
                  key={l.code}
                  onClick={() => {
                    setLanguage(l.code);
                    setLangMenuOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: currentLang === l.code ? 'var(--color-primary-light)' : 'transparent',
                    color: currentLang === l.code ? 'var(--color-primary)' : 'var(--text-primary)',
                    fontWeight: currentLang === l.code ? 600 : 400,
                    fontSize: '0.8125rem',
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => { if (currentLang !== l.code) e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'; }}
                  onMouseLeave={(e) => { if (currentLang !== l.code) e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <span>{l.nativeName}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{l.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Theme Switcher Toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.15s ease',
            flexShrink: 0
          }}
        >
          {isDark ? (
            <Sun style={{ width: '1rem', height: '1rem', color: '#f59e0b' }} />
          ) : (
            <Moon style={{ width: '1rem', height: '1rem', color: '#0284c7' }} />
          )}
        </button>

        {/* Alarm / Notification Bell */}
        <button
          onClick={onOpenNotifications}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            position: 'relative',
            flexShrink: 0
          }}
        >
          <Bell style={{ width: '1rem', height: '1rem', color: activeAlerts.length > 0 ? 'var(--color-critical)' : 'var(--text-secondary)' }} />
          {activeAlerts.length > 0 && (
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-critical)',
              boxShadow: '0 0 6px rgba(220, 38, 38, 0.8)'
            }} />
          )}
        </button>

        {/* User Profile Pill & Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.25rem 0.5rem',
              borderRadius: '9999px',
              backgroundColor: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            <img
              src={user?.avatar || (isOwner ? OWNER_ROBOT_AVATAR : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80')}
              alt={user?.name}
              style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div style={{ textAlign: 'left', display: 'none' }} className="sm:block">
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.1 }}>
                {user?.name?.split(' ')[0] || 'User'}
              </p>
              <p style={{ fontSize: '0.625rem', fontWeight: 600, color: isOwner ? 'var(--color-primary)' : 'var(--color-accent)' }}>
                {isOwner ? 'OWNER' : 'SUPERVISOR'}
              </p>
            </div>
            <ChevronDown style={{ width: '0.75rem', height: '0.75rem', color: 'var(--text-muted)' }} />
          </button>

          {userMenuOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '0.5rem',
              width: '240px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 50,
              padding: '0.75rem'
            }}>
              <div style={{ paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
                <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {user?.name}
                </p>
                <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                  {user?.email}
                </p>
                <span style={{
                  display: 'inline-block',
                  marginTop: '0.35rem',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  padding: '0.15rem 0.5rem',
                  borderRadius: '4px',
                  backgroundColor: isOwner ? 'var(--color-primary-light)' : 'rgba(15, 118, 110, 0.12)',
                  color: isOwner ? 'var(--color-primary)' : 'var(--color-accent)'
                }}>
                  {user?.roleTitle}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <button
                  onClick={() => { onNavigate('settings'); setUserMenuOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.45rem 0.6rem',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: 'transparent',
                    color: 'var(--text-primary)',
                    fontSize: '0.8125rem',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <User style={{ width: '0.9rem', height: '0.9rem', color: 'var(--text-secondary)' }} />
                  {t('navSettings', 'Settings')}
                </button>

                <button
                  onClick={() => { logout(); setUserMenuOpen(false); }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.45rem 0.6rem',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: 'transparent',
                    color: 'var(--color-critical)',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-critical-bg)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <LogOut style={{ width: '0.9rem', height: '0.9rem' }} />
                  {t('logout', 'Sign Out')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

