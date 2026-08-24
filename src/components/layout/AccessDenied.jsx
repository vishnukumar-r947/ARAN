import React from 'react';
import { ShieldAlert, ArrowLeft, Lock, Wrench } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export default function AccessDenied({ onNavigate }) {
  const { isManager, login } = useAuth();
  const { t } = useLanguage();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '65vh',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: 'var(--color-critical-bg)',
        color: 'var(--color-critical)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
        border: '1px solid var(--color-critical-border)'
      }}>
        <ShieldAlert style={{ width: '2rem', height: '2rem' }} />
      </div>

      <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
        403 • {t('accessRestricted', 'Access Restricted')}
      </h2>

      <p style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', maxWidth: '480px', marginBottom: '1.5rem', lineHeight: 1.6 }}>
        This section is restricted to <strong>Factory Owners</strong>. As a Manager/Supervisor, you have authorized access to <strong>Maintenance Center</strong> and <strong>Worker Safety Center</strong>.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          onClick={() => onNavigate('maintenance')}
          className="sentinel-btn-primary"
        >
          <Wrench style={{ width: '1rem', height: '1rem' }} />
          Go to Maintenance Center
        </button>

        <button
          onClick={() => login('owner')}
          className="sentinel-btn-secondary"
        >
          <Lock style={{ width: '1rem', height: '1rem' }} />
          Switch to Owner Mode
        </button>
      </div>
    </div>
  );
}
