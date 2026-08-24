import React, { useState } from 'react';
import { 
  User, 
  Shield, 
  Bell, 
  Cpu, 
  HardHat, 
  Globe, 
  Sun, 
  Moon, 
  CheckCircle2, 
  Save, 
  Radio,
  Sliders,
  Download
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const { theme, setTheme, isDark } = useTheme();
  const { currentLang, setLanguage, languages, t } = useLanguage();

  const [activeTab, setActiveTab] = useState('profile');
  const [savedToast, setSavedToast] = useState(false);

  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Form State — Profile tab
  const [orgName, setOrgName] = useState(user?.organization || 'Sri Lakshmi Precision Engineering (MSME Unit)');
  const [plantAddress, setPlantAddress] = useState(user?.plantLocation || 'Plot 42, Ambattur Industrial Estate, Chennai, TN - 600058');
  const [profileName, setProfileName] = useState(user?.name || 'Vishnu Kumar');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'owner@srilakshmiprecision.in');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '+91 98400 12345');

  // Alert Channels tab state (was missing — caused white screen)
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [browserAlerts, setBrowserAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(false);

  // Sensor Thresholds & MQTT tab state (was missing — caused white screen)
  const [vibSensitivity, setVibSensitivity] = useState(4.5);
  const [tempSensitivity, setTempSensitivity] = useState(75);

  // Worker Safety Rules tab state (was missing — caused white screen)
  const [ppeStrictLevel, setPpeStrictLevel] = useState('Standard');

  const handleStartEdit = () => {
    setOrgName(user?.organization || 'Sri Lakshmi Precision Engineering (MSME Unit)');
    setPlantAddress(user?.plantLocation || 'Plot 42, Ambattur Industrial Estate, Chennai, TN - 600058');
    setProfileName(user?.name || 'Vishnu Kumar');
    setProfileEmail(user?.email || 'owner@srilakshmiprecision.in');
    setProfilePhone(user?.phone || '+91 98400 12345');
    setIsEditingProfile(true);
  };

  const handleCancelEdit = () => {
    setOrgName(user?.organization || 'Sri Lakshmi Precision Engineering (MSME Unit)');
    setPlantAddress(user?.plantLocation || 'Plot 42, Ambattur Industrial Estate, Chennai, TN - 600058');
    setProfileName(user?.name || 'Vishnu Kumar');
    setProfileEmail(user?.email || 'owner@srilakshmiprecision.in');
    setProfilePhone(user?.phone || '+91 98400 12345');
    setIsEditingProfile(false);
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    if (updateUser) {
      updateUser({
        name: profileName,
        email: profileEmail,
        phone: profilePhone,
        organization: orgName,
        plantLocation: plantAddress
      });
    }
    setIsEditingProfile(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const isOwner = user?.role === 'owner';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
          {t('settingsTitle', 'System & Industrial Configuration')}
        </h2>
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Manage plant profile, IoT MQTT brokers, AI vibration thresholds, language, and security
        </p>
      </div>

      {savedToast && (
        <div style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'var(--color-healthy-bg)', border: '1px solid var(--color-healthy-border)', color: 'var(--color-healthy)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8125rem', fontWeight: 600 }}>
          <CheckCircle2 style={{ width: '1.1rem', height: '1.1rem' }} />
          {t('savedSuccess', 'Settings & profile updated successfully.')}
        </div>
      )}

      {/* Main Settings Grid */}
      <div className="responsive-grid-settings">
        
        {/* Left Tabs (Desktop vertical sidebar / Mobile horizontal scroll bar) */}
        <div className="sentinel-card" style={{ padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', height: 'fit-content', overflowX: 'auto' }}>
          {[
            { id: 'profile', label: t('tabProfile', 'Profile & Plant'), icon: User },
            { id: 'security', label: t('tabSecurity', 'Security & 2FA'), icon: Shield },
            { id: 'notifications', label: t('tabNotifications', 'Alert Channels'), icon: Bell },
            { id: 'machines', label: t('tabMachinePrefs', 'Sensor Thresholds & MQTT'), icon: Cpu },
            { id: 'safety', label: t('tabWorkerSafety', 'Worker Safety Rules'), icon: HardHat },
            { id: 'appearance', label: t('tabAppearance', 'Language & Theme'), icon: Globe }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
                  color: isActive ? 'var(--color-primary)' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 500,
                  fontSize: '0.8125rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon style={{ width: '1rem', height: '1rem', flexShrink: 0 }} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Settings Panel */}
        <form onSubmit={handleSave} className="sentinel-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: 0 }}>
          
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* Profile Card Header with Avatar & Status */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.25rem',
                borderRadius: '12px',
                backgroundColor: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-color)',
                flexWrap: 'wrap',
                gap: '1rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '3px solid var(--color-primary)',
                      boxShadow: 'var(--shadow-md)'
                    }}
                  />
                  <div>
                    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                      {user?.name}
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--color-primary)', fontWeight: 600, marginTop: '0.2rem' }}>
                      {user?.roleTitle}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      ID: {user?.id} • {user?.organization}
                    </span>
                  </div>
                </div>

                {!isEditingProfile ? (
                  <button
                    type="button"
                    onClick={handleStartEdit}
                    className="sentinel-btn-primary"
                    style={{ padding: '0.55rem 1.15rem' }}
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      style={{
                        padding: '0.55rem 1rem',
                        borderRadius: '6px',
                        border: '1px solid var(--border-color)',
                        backgroundColor: 'var(--bg-card)',
                        color: 'var(--text-secondary)',
                        fontSize: '0.8125rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSave}
                      className="sentinel-btn-primary"
                      style={{ padding: '0.55rem 1.15rem' }}
                    >
                      <Save style={{ width: '1rem', height: '1rem' }} />
                      Save Changes
                    </button>
                  </div>
                )}
              </div>

              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.5rem' }}>
                Plant & Organization Information
              </h4>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Enterprise Name (MSME Unit)
                </label>
                <input
                  type="text"
                  value={orgName}
                  disabled={!isEditingProfile}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="sentinel-input"
                  style={{ opacity: isEditingProfile ? 1 : 0.85, backgroundColor: isEditingProfile ? 'var(--bg-card)' : 'var(--bg-surface-subtle)' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Plant Physical Location
                </label>
                <input
                  type="text"
                  value={plantAddress}
                  disabled={!isEditingProfile}
                  onChange={(e) => setPlantAddress(e.target.value)}
                  className="sentinel-input"
                  style={{ opacity: isEditingProfile ? 1 : 0.85, backgroundColor: isEditingProfile ? 'var(--bg-card)' : 'var(--bg-surface-subtle)' }}
                />
              </div>

              <div className="responsive-form-2col">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                    Full User Name
                  </label>
                  <input
                    type="text"
                    value={profileName}
                    disabled={!isEditingProfile}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="sentinel-input"
                    style={{ opacity: isEditingProfile ? 1 : 0.85, backgroundColor: isEditingProfile ? 'var(--bg-card)' : 'var(--bg-surface-subtle)' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                    Contact Phone Number
                  </label>
                  <input
                    type="text"
                    value={profilePhone}
                    disabled={!isEditingProfile}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="sentinel-input"
                    style={{ opacity: isEditingProfile ? 1 : 0.85, backgroundColor: isEditingProfile ? 'var(--bg-card)' : 'var(--bg-surface-subtle)' }}
                  />
                </div>
              </div>

              <div className="responsive-form-2col">
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                    Account Email Address
                  </label>
                  <input
                    type="email"
                    value={profileEmail}
                    disabled={!isEditingProfile}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="sentinel-input"
                    style={{ opacity: isEditingProfile ? 1 : 0.85, backgroundColor: isEditingProfile ? 'var(--bg-card)' : 'var(--bg-surface-subtle)' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                    Active Terminal Role
                  </label>
                  <input
                    type="text"
                    value={user?.roleTitle || (isOwner ? 'Plant Owner / Owner' : 'Shop Floor Production Supervisor')}
                    readOnly
                    className="sentinel-input"
                    style={{ opacity: 0.85, cursor: 'not-allowed', backgroundColor: 'var(--bg-surface-subtle)' }}
                  />
                </div>
              </div>

              {isEditingProfile && (
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    style={{
                      padding: '0.6rem 1.25rem',
                      borderRadius: '6px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-secondary)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="sentinel-btn-primary"
                  >
                    <Save style={{ width: '1rem', height: '1rem' }} />
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Terminal Security & Authentication
              </h3>

              <div style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>Two-Factor Authentication (2FA)</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Require SMS OTP on mobile for remote factory maintenance authorizations.</p>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10b981' }}>ENABLED</span>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  Change Terminal Password
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <input type="password" placeholder="Current Password" className="sentinel-input" />
                  <input type="password" placeholder="New Password" className="sentinel-input" />
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Industrial Emergency Alert Channels
              </h3>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8125rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} />
                <span>Send Emergency Email alerts on Critical Machine breakdowns (&gt; 7.0 mm/s)</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8125rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                <input type="checkbox" checked={browserAlerts} onChange={(e) => setBrowserAlerts(e.target.checked)} />
                <span>Instant Browser Web Audio Siren on Worker PPE safety violation</span>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8125rem', color: 'var(--text-primary)', cursor: 'pointer' }}>
                <input type="checkbox" checked={whatsappAlerts} onChange={(e) => setWhatsappAlerts(e.target.checked)} />
                <span>WhatsApp MSME Alert Bot integration (+91 98401 XXXXX)</span>
              </label>
            </div>
          )}

          {/* Sensor Thresholds & MQTT Tab */}
          {activeTab === 'machines' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                IoT Sensors & MQTT Broker Configuration
              </h3>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  MQTT Broker Endpoint (ESP32 Live Telemetry)
                </label>
                <input type="text" defaultValue="mqtts://broker.aran-ai.msme:8883/factory/chennai-bay-a" className="sentinel-input" />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                  <span>Vibration Warning Threshold (ISO 10816 Limit):</span>
                  <strong>{vibSensitivity} mm/s RMS</strong>
                </div>
                <input
                  type="range"
                  min="2.0"
                  max="8.0"
                  step="0.1"
                  value={vibSensitivity}
                  onChange={(e) => setVibSensitivity(e.target.value)}
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                  <span>Temperature Alert Limit:</span>
                  <strong>{tempSensitivity} °C</strong>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  step="1"
                  value={tempSensitivity}
                  onChange={(e) => setTempSensitivity(e.target.value)}
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          )}

          {/* Worker Safety Rules Tab */}
          {activeTab === 'safety' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Workplace PPE & Vision Rules
              </h3>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                  PPE Strictness Protocol
                </label>
                <select
                  value={ppeStrictLevel}
                  onChange={(e) => setPpeStrictLevel(e.target.value)}
                  className="sentinel-input"
                >
                  <option value="Standard">Standard (Hard Hat + Safety Boots)</option>
                  <option value="High">High (Hard Hat + High-Vis Vest + Boots + Ear Protection)</option>
                  <option value="Hazchem">Hazchem Strict (Full Chemical Respirator + Visor)</option>
                </select>
              </div>

              <div style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)' }}>
                <h4 style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Non-Intrusive Privacy Standard
                </h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  Computer vision models detect only PPE bounding geometries and spatial bounding perimeters. No sensitive personal biometrics are processed.
                </p>
              </div>
            </div>
          )}

          {/* Appearance & Language Tab (Section 20 & 21 Requirements) */}
          {activeTab === 'appearance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Language & Appearance
              </h3>

              {/* Theme Selector */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  Visual Theme (Default: Light Mode)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div
                    onClick={() => setTheme('light')}
                    style={{
                      padding: '1rem',
                      borderRadius: '8px',
                      border: '2px solid',
                      borderColor: theme === 'light' ? 'var(--color-primary)' : 'var(--border-color)',
                      backgroundColor: '#ffffff',
                      color: '#0f172a',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <Sun style={{ width: '1.5rem', height: '1.5rem', color: '#0284c7' }} />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.875rem' }}>{t('lightMode', 'Light Mode')}</strong>
                      <span style={{ fontSize: '0.7rem', color: '#64748b' }}>Clean industrial gray/white with emerald accents</span>
                    </div>
                  </div>

                  <div
                    onClick={() => setTheme('dark')}
                    style={{
                      padding: '1rem',
                      borderRadius: '8px',
                      border: '2px solid',
                      borderColor: theme === 'dark' ? 'var(--color-primary)' : 'var(--border-color)',
                      backgroundColor: '#090d16',
                      color: '#f8fafc',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <Moon style={{ width: '1.5rem', height: '1.5rem', color: '#38bdf8' }} />
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.875rem' }}>{t('darkMode', 'Dark Mode')}</strong>
                      <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Dark charcoal surfaces with glowing telemetry</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Language Selector (13 Indian Languages + English) */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  Select Application Language (13 Indian Languages Supported)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.5rem' }}>
                  {languages.map(l => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLanguage(l.code)}
                      style={{
                        padding: '0.55rem 0.65rem',
                        borderRadius: '6px',
                        border: '1px solid',
                        borderColor: currentLang === l.code ? 'var(--color-primary)' : 'var(--border-color)',
                        backgroundColor: currentLang === l.code ? 'var(--color-primary-light)' : 'var(--bg-surface-subtle)',
                        color: currentLang === l.code ? 'var(--color-primary)' : 'var(--text-primary)',
                        fontWeight: currentLang === l.code ? 700 : 500,
                        fontSize: '0.8125rem',
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '0.875rem' }}>{l.nativeName}</span>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{l.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Submit Save Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
            <button type="submit" className="sentinel-btn-primary">
              <Save style={{ width: '1rem', height: '1rem' }} />
              {t('saveChanges', 'Save Configuration')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
