import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Wrench } from 'lucide-react';

export default function SeverityBadge({ severity = "Healthy", label }) {
  const normalized = severity.toLowerCase();
  const text = label || severity;

  if (normalized === 'critical' || normalized === 'danger') {
    return (
      <span className="badge-critical">
        <AlertCircle style={{ width: '0.8rem', height: '0.8rem' }} />
        {text}
      </span>
    );
  }

  if (normalized === 'warning' || normalized === 'caution' || normalized === 'high') {
    return (
      <span className="badge-warning">
        <AlertTriangle style={{ width: '0.8rem', height: '0.8rem' }} />
        {text}
      </span>
    );
  }

  if (normalized === 'maintenance' || normalized === 'repair') {
    return (
      <span style={{
        backgroundColor: 'rgba(56, 189, 248, 0.12)',
        color: '#0284c7',
        border: '1px solid rgba(56, 189, 248, 0.3)',
        padding: '0.2rem 0.6rem',
        borderRadius: '9999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35rem'
      }}>
        <Wrench style={{ width: '0.8rem', height: '0.8rem' }} />
        {text}
      </span>
    );
  }

  return (
    <span className="badge-healthy">
      <CheckCircle2 style={{ width: '0.8rem', height: '0.8rem' }} />
      {text}
    </span>
  );
}
