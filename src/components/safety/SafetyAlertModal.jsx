import React from 'react';
import { X, AlertTriangle, ShieldAlert, CheckCircle2, Video, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useMachineData } from '../../context/MachineDataContext';

export default function SafetyAlertModal({ event, onClose, onAcknowledge, onResolve }) {
  const { t } = useLanguage();
  if (!event) return null;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.65)', backdropFilter: 'blur(4px)' }} 
      />

      {/* Modal Card */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '540px',
        maxHeight: '90vh',
        backgroundColor: 'var(--bg-surface)',
        border: '1px solid var(--color-critical-border)',
        borderRadius: '12px',
        boxShadow: 'var(--shadow-lg)',
        zIndex: 10000,
        overflowY: 'auto'
      }}>
        {/* Header */}
        <div style={{
          padding: '1rem 1.25rem',
          backgroundColor: 'var(--color-critical-bg)',
          borderBottom: '1px solid var(--color-critical-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--color-critical)' }}>
            <ShieldAlert style={{ width: '1.5rem', height: '1.5rem', flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '0.9rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {t('safetyAlertTitle', 'WORKPLACE SAFETY VIOLATION DETECTED')}
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {event.cameraFeed} • AI Confidence: {event.aiConfidence}
              </p>
            </div>
          </div>

          <button onClick={onClose} style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem' }}>
            <X style={{ width: '1.25rem', height: '1.25rem' }} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Worker Snapshot & Details */}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <img
              src={event.snapshotUrl}
              alt="Snapshot"
              style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border-color)' }}
            />
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Worker In Violation</span>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {event.workerName} ({event.workerId})
              </h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-critical)', fontWeight: 600, marginTop: '0.2rem' }}>
                Violation: {event.issue}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Location: {event.location} • Time: {event.timestamp}
              </p>
            </div>
          </div>

          {/* Recommended Action */}
          <div style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Standard Safety Protocol Action
            </span>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
              {event.recommendedAction}
            </p>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onAcknowledge(event.id)}
              className="sentinel-btn-secondary"
            >
              {t('acknowledgeAlert', 'Acknowledge Alert')}
            </button>

            <button
              onClick={() => onResolve(event.id)}
              className="sentinel-btn-primary"
              style={{ backgroundColor: '#10b981' }}
            >
              <CheckCircle2 style={{ width: '1rem', height: '1rem' }} />
              {t('resolveAlert', 'Resolve & Clear Violation')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
