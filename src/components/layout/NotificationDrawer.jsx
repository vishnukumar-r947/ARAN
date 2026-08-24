import React from 'react';
import { X, AlertTriangle, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { useMachineData } from '../../context/MachineDataContext';
import { useLanguage } from '../../context/LanguageContext';

export default function NotificationDrawer({ isOpen, onClose, onSelectAlert, onNavigate }) {
  const { safetyEvents, machines } = useMachineData();
  const { t } = useLanguage();

  if (!isOpen) return null;

  const activeSafetyEvents = safetyEvents.filter(s => s.status === 'Active');
  const criticalMachines = machines.filter(m => m.status === 'Critical' || m.status === 'Warning');

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', justifyContent: 'flex-end' }}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(2px)' }} 
      />

      {/* Drawer Panel */}
      <div style={{
        position: 'relative',
        width: '380px',
        maxWidth: '85vw',
        height: '100%',
        backgroundColor: 'var(--bg-surface)',
        borderLeft: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 101,
        padding: '1.25rem'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Live Industrial Alarms
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {activeSafetyEvents.length + criticalMachines.length} Active events require attention
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.25rem' }}
          >
            <X style={{ width: '1.25rem', height: '1.25rem' }} />
          </button>
        </div>

        {/* Alarm List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          
          {/* Worker Safety Alarms */}
          <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Worker Safety Violations
          </p>

          {activeSafetyEvents.map(evt => (
            <div
              key={evt.id}
              onClick={() => { onSelectAlert(evt); onClose(); }}
              style={{
                padding: '0.85rem',
                borderRadius: '8px',
                backgroundColor: 'var(--color-critical-bg)',
                border: '1px solid var(--color-critical-border)',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-critical)', fontWeight: 600, fontSize: '0.8125rem', marginBottom: '0.25rem' }}>
                <AlertCircle style={{ width: '1rem', height: '1rem' }} />
                <span>{evt.issue}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                Worker: <strong>{evt.workerName}</strong> ({evt.workerId})
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                <span>{evt.location}</span>
                <span style={{ fontWeight: 600, color: 'var(--color-critical)' }}>{evt.timestamp}</span>
              </div>
            </div>
          ))}

          {/* Machine Warnings */}
          <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.5rem' }}>
            Predictive Machine Warnings
          </p>

          {criticalMachines.map(m => (
            <div
              key={m.id}
              onClick={() => { onNavigate('machine-details'); onClose(); }}
              style={{
                padding: '0.85rem',
                borderRadius: '8px',
                backgroundColor: m.status === 'Critical' ? 'var(--color-critical-bg)' : 'var(--color-warning-bg)',
                border: `1px solid ${m.status === 'Critical' ? 'var(--color-critical-border)' : 'var(--color-warning-border)'}`,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.8125rem', color: 'var(--text-primary)' }}>{m.id} • {m.shortName}</span>
                <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: m.status === 'Critical' ? 'var(--color-critical)' : 'var(--color-warning)' }}>
                  {m.status} ({m.healthScore}%)
                </span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {m.detectedIssues[0]?.problem || "Vibration / Thermal anomaly"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
