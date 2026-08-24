import React, { useState } from 'react';
import { Shield, Lock, Mail, UserCheck, Wrench, ArrowRight, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function LoginPage({ onLoginSuccess }) {
  const { login } = useAuth();
  const { t } = useLanguage();
  const { isDark } = useTheme();

  const [selectedRole, setSelectedRole] = useState('owner'); // 'owner' or 'manager'
  const [email, setEmail] = useState('owner@srilakshmiprecision.in');
  const [password, setPassword] = useState('Sentinel@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    if (role === 'owner') {
      setEmail('owner@srilakshmiprecision.in');
    } else {
      setEmail('supervisor@srilakshmiprecision.in');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    login(selectedRole, email, password, rememberMe);
    if (onLoginSuccess) onLoginSuccess();
  };

  const handleQuickLogin = (role) => {
    setSelectedRole(role);
    const defaultEmail = role === 'owner' ? 'owner@srilakshmiprecision.in' : 'supervisor@srilakshmiprecision.in';
    login(role, defaultEmail, 'Sentinel@2026', true);
    if (onLoginSuccess) onLoginSuccess();
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-main)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem 0.75rem',
      position: 'relative'
    }}>
      {/* Background Industrial Subtle Pattern */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: isDark ? 0.15 : 0.05,
        backgroundImage: 'radial-gradient(#0284c7 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        pointerEvents: 'none'
      }} />

      {/* Main Login Card */}
      <div className="sentinel-card" style={{
        width: '100%',
        maxWidth: '460px',
        padding: '1.5rem 1.25rem',
        position: 'relative',
        zIndex: 10,
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--shadow-lg)'
      }}>
        
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: 'var(--color-primary)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.75rem auto',
            boxShadow: '0 0 16px rgba(2, 132, 199, 0.4)'
          }}>
            <Shield style={{ width: '1.5rem', height: '1.5rem' }} />
          </div>

          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {t('loginTitle', 'Welcome to ARAN')}
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            {t('loginSubtitle', 'Smart Machine Health & Worker Safety Platform')}
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '0.35rem',
          backgroundColor: 'var(--bg-surface-subtle)',
          padding: '0.25rem',
          borderRadius: '10px',
          marginBottom: '1.25rem'
        }}>
          <button
            type="button"
            onClick={() => handleRoleChange('owner')}
            style={{
              padding: '0.5rem 0.35rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: selectedRole === 'owner' ? 'var(--bg-surface)' : 'transparent',
              color: selectedRole === 'owner' ? 'var(--color-primary)' : 'var(--text-secondary)',
              fontWeight: selectedRole === 'owner' ? 700 : 500,
              fontSize: '0.75rem',
              cursor: 'pointer',
              boxShadow: selectedRole === 'owner' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s ease',
              textAlign: 'center'
            }}
          >
            {t('roleOwner', 'OWNER')}
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('manager')}
            style={{
              padding: '0.5rem 0.35rem',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: selectedRole === 'manager' ? 'var(--bg-surface)' : 'transparent',
              color: selectedRole === 'manager' ? 'var(--color-accent)' : 'var(--text-secondary)',
              fontWeight: selectedRole === 'manager' ? 700 : 500,
              fontSize: '0.75rem',
              cursor: 'pointer',
              boxShadow: selectedRole === 'manager' ? 'var(--shadow-sm)' : 'none',
              transition: 'all 0.15s ease',
              textAlign: 'center'
            }}
          >
            {t('roleManager', 'SUPERVISOR')}
          </button>
        </div>

        {/* Role Guidance Banner */}
        <div style={{
          padding: '0.6rem 0.85rem',
          borderRadius: '8px',
          backgroundColor: selectedRole === 'owner' ? 'var(--color-primary-light)' : 'rgba(15, 118, 110, 0.12)',
          border: `1px solid ${selectedRole === 'owner' ? 'rgba(56, 189, 248, 0.4)' : 'rgba(20, 184, 166, 0.4)'}`,
          color: selectedRole === 'owner' ? 'var(--color-primary)' : 'var(--color-accent)',
          fontSize: '0.75rem',
          fontWeight: 500,
          marginBottom: '1.25rem',
          lineHeight: 1.4
        }}>
          {selectedRole === 'owner'
            ? 'Owner Mode: Full access to Executive Dashboard, 12 Machines, 3D Twin & Settings.'
            : 'Manager Mode: Access limited to Maintenance Center & Worker Safety Center.'}
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Email */}
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              {t('email', 'Work Email')}
            </label>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Mail style={{ position: 'absolute', left: '0.75rem', width: '1rem', height: '1rem', color: 'var(--text-muted)' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@msme-factory.com"
                className="sentinel-input"
                style={{ paddingLeft: '2.25rem' }}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
              <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {t('password', 'Password')}
              </label>
              <button
                type="button"
                onClick={() => setForgotModalOpen(true)}
                style={{ fontSize: '0.75rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}
              >
                {t('forgotPassword', 'Forgot Password?')}
              </button>
            </div>

            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Lock style={{ position: 'absolute', left: '0.75rem', width: '1rem', height: '1rem', color: 'var(--text-muted)' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="sentinel-input"
                style={{ paddingLeft: '2.25rem', paddingRight: '2.25rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '0.75rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                {showPassword ? <EyeOff style={{ width: '1rem', height: '1rem' }} /> : <Eye style={{ width: '1rem', height: '1rem' }} />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ cursor: 'pointer' }}
            />
            <label htmlFor="remember" style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
              {t('rememberMe', 'Remember me on this terminal')}
            </label>
          </div>

          {error && (
            <div style={{ padding: '0.5rem', borderRadius: '6px', backgroundColor: 'var(--color-critical-bg)', color: 'var(--color-critical)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <AlertCircle style={{ width: '0.9rem', height: '0.9rem' }} />
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="sentinel-btn-primary"
            style={{ width: '100%', padding: '0.75rem', fontSize: '0.9375rem', marginTop: '0.5rem' }}
          >
            {t('loginBtn', 'Sign In to Industrial Portal')}
            <ArrowRight style={{ width: '1.1rem', height: '1.1rem' }} />
          </button>
        </form>

        {/* 1-Click Demo Buttons for Hackathon Demonstrations */}
        <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            QUICK 1-CLICK DEMO ACCESS
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => handleQuickLogin('owner')}
              className="sentinel-btn-secondary"
              style={{ padding: '0.5rem', fontSize: '0.75rem' }}
            >
              <UserCheck style={{ width: '0.85rem', height: '0.85rem', color: 'var(--color-primary)' }} />
              {t('quickLoginOwner', 'Owner Login')}
            </button>

            <button
              type="button"
              onClick={() => handleQuickLogin('manager')}
              className="sentinel-btn-secondary"
              style={{ padding: '0.5rem', fontSize: '0.75rem' }}
            >
              <Wrench style={{ width: '0.85rem', height: '0.85rem', color: 'var(--color-accent)' }} />
              {t('quickLoginManager', 'Supervisor Login')}
            </button>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div onClick={() => setForgotModalOpen(false)} style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(3px)' }} />
          <div className="sentinel-card" style={{ position: 'relative', width: '100%', maxWidth: '400px', padding: '1.5rem', zIndex: 10000, backgroundColor: 'var(--bg-surface)' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Reset Terminal Password
            </h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Enter your plant work email to receive a secure password recovery token.
            </p>
            {forgotSent ? (
              <div style={{ padding: '0.75rem', borderRadius: '8px', backgroundColor: 'var(--color-healthy-bg)', color: 'var(--color-healthy)', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle2 style={{ width: '1.1rem', height: '1.1rem' }} />
                Recovery link sent to your work email.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <input
                  type="email"
                  value={forgotEmail || email}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="name@msme-factory.com"
                  className="sentinel-input"
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                  <button onClick={() => setForgotModalOpen(false)} className="sentinel-btn-secondary">
                    Cancel
                  </button>
                  <button onClick={() => setForgotSent(true)} className="sentinel-btn-primary">
                    Send Token
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
