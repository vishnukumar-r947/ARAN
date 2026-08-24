import React from 'react';

export default function HealthGauge({ score = 85, size = 120, strokeWidth = 10, label = "Health Score" }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 75) return '#10b981'; // Green
    if (s >= 50) return '#f59e0b'; // Amber
    return '#ef4444'; // Red
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--border-subtle)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Gauge progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getColor(score)}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.4s ease' }}
          />
        </svg>

        {/* Center score readout */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: size * 0.26, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1 }}>
            {score}%
          </span>
          <span style={{ fontSize: size * 0.1, fontWeight: 600, color: getColor(score), marginTop: '2px' }}>
            {score >= 75 ? 'OPTIMAL' : score >= 50 ? 'WARNING' : 'CRITICAL'}
          </span>
        </div>
      </div>

      {label && (
        <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', marginTop: '0.4rem' }}>
          {label}
        </span>
      )}
    </div>
  );
}
