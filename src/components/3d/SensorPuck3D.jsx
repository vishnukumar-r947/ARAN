import React from 'react';
import { Wifi, Radio, Cpu } from 'lucide-react';

export default function SensorPuck3D({ label = "ESP32-S3 IoT Node", isLive = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.75rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)', fontSize: '0.75rem' }}>
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: isLive ? '#10b981' : '#f59e0b' }} />
        {isLive && (
          <span style={{ position: 'absolute', width: '16px', height: '16px', borderRadius: '50%', border: '1px solid #10b981', animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite' }} />
        )}
      </div>
      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{label}</span>
      <span style={{ color: 'var(--text-muted)' }}>• MQTT 20ms</span>
      <Wifi style={{ width: '0.85rem', height: '0.85rem', color: 'var(--color-primary)' }} />
    </div>
  );
}
