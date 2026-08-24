import React from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export default function TelemetryChart({ title, value, unit, baseline, threshold, trend, status, timeRange = '24h', color = "#0284c7" }) {
  // Generate synthetic smooth curve based on timeRange and current value
  const pointsCount = timeRange === '1h' ? 24 : timeRange === '6h' ? 36 : timeRange === '24h' ? 48 : 60;
  
  const generatePoints = () => {
    const pts = [];
    const base = baseline || (value * 0.75);
    const target = value;
    const diff = target - base;

    for (let i = 0; i < pointsCount; i++) {
      const progress = i / (pointsCount - 1);
      // Realistic sine wave with upward drift towards current value
      const wave = Math.sin(progress * Math.PI * 3 + (timeRange === '1h' ? 1 : 2)) * (diff * 0.25);
      const val = base + (diff * progress) + wave + (Math.sin(i * 1.5) * (diff * 0.08));
      pts.push(Math.max(0, val));
    }
    return pts;
  };

  const points = generatePoints();
  const maxVal = Math.max(...points, threshold ? threshold * 1.15 : value * 1.3);
  const minVal = Math.min(...points, baseline ? baseline * 0.85 : 0);

  const svgWidth = 320;
  const svgHeight = 110;
  const paddingY = 15;

  const getSvgY = (v) => {
    const range = maxVal - minVal || 1;
    return svgHeight - paddingY - ((v - minVal) / range) * (svgHeight - paddingY * 2);
  };

  const pathD = points.reduce((acc, pt, idx) => {
    const x = (idx / (pointsCount - 1)) * svgWidth;
    const y = getSvgY(pt);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const areaD = `${pathD} L ${svgWidth} ${svgHeight} L 0 ${svgHeight} Z`;

  const thresholdY = threshold ? getSvgY(threshold) : null;
  const baselineY = baseline ? getSvgY(baseline) : null;

  return (
    <div className="sentinel-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {title}
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginTop: '0.15rem' }}>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: status === 'critical' ? 'var(--color-critical)' : status === 'warning' ? 'var(--color-warning)' : 'var(--text-primary)' }}>
              {value}
            </span>
            <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              {unit}
            </span>
          </div>
        </div>

        <div style={{ textAlign: 'right', fontSize: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: trend === 'up' ? 'var(--color-critical)' : trend === 'down' ? 'var(--color-healthy)' : 'var(--text-muted)', fontWeight: 600 }}>
            {trend === 'up' && <TrendingUp style={{ width: '0.85rem', height: '0.85rem' }} />}
            {trend === 'down' && <TrendingDown style={{ width: '0.85rem', height: '0.85rem' }} />}
            <span>{trend === 'up' ? 'Rising' : trend === 'down' ? 'Cooling' : 'Stable'}</span>
          </div>
          {threshold && (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
              Limit: {threshold} {unit}
            </span>
          )}
        </div>
      </div>

      {/* SVG Sparkline / Area Chart */}
      <div style={{ width: '100%', height: '110px', marginTop: 'auto', position: 'relative' }}>
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          <defs>
            <linearGradient id={`grad-${title.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.35" />
              <stop offset="100%" stopColor={color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Threshold Line */}
          {thresholdY && (
            <line x1="0" y1={thresholdY} x2={svgWidth} y2={thresholdY} stroke="#ef4444" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          )}

          {/* Baseline Line */}
          {baselineY && (
            <line x1="0" y1={baselineY} x2={svgWidth} y2={baselineY} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          )}

          {/* Area Fill */}
          <path d={areaD} fill={`url(#grad-${title.replace(/\s+/g, '')})`} />

          {/* Main Stroke */}
          <path d={pathD} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Current Value End Node */}
          <circle cx={svgWidth} cy={getSvgY(value)} r="4" fill={color} stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
