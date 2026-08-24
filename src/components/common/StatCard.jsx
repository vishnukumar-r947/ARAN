import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({ title, value, subtitle, icon: Icon, trend, trendValue, status = "normal", onClick }) {
  const getStatusColor = () => {
    if (status === 'critical') return 'var(--color-critical)';
    if (status === 'warning') return 'var(--color-warning)';
    if (status === 'healthy') return 'var(--color-healthy)';
    return 'var(--color-primary)';
  };

  const getStatusBg = () => {
    if (status === 'critical') return 'var(--color-critical-bg)';
    if (status === 'warning') return 'var(--color-warning-bg)';
    if (status === 'healthy') return 'var(--color-healthy-bg)';
    return 'var(--color-primary-light)';
  };

  return (
    <div 
      className="sentinel-card" 
      onClick={onClick}
      style={{
        padding: '1.25rem',
        cursor: onClick ? 'pointer' : 'default',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
        <div>
          <p style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
            {title}
          </p>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {value}
          </h3>
        </div>

        {Icon && (
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            backgroundColor: getStatusBg(),
            color: getStatusColor(),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Icon style={{ width: '1.25rem', height: '1.25rem' }} />
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <span>{subtitle}</span>

        {trend && (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.2rem',
            fontWeight: 600,
            color: trend === 'up' ? 'var(--color-critical)' : trend === 'down' ? 'var(--color-healthy)' : 'var(--text-muted)'
          }}>
            {trend === 'up' && <TrendingUp style={{ width: '0.85rem', height: '0.85rem' }} />}
            {trend === 'down' && <TrendingDown style={{ width: '0.85rem', height: '0.85rem' }} />}
            {trend === 'steady' && <Minus style={{ width: '0.85rem', height: '0.85rem' }} />}
            {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}
