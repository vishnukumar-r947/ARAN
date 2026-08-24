import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Cpu, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  Wrench, 
  Activity, 
  Clock, 
  ShieldAlert, 
  Info,
  Calendar,
  Layers,
  Zap,
  Volume2,
  ChevronDown
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMachineData } from '../context/MachineDataContext';
import MachineModelViewer3D from '../components/3d/MachineModelViewer3D';
import TelemetryChart from '../components/common/TelemetryChart';
import SeverityBadge from '../components/common/SeverityBadge';
import HealthGauge from '../components/common/HealthGauge';
import SensorPuck3D from '../components/3d/SensorPuck3D';

export default function MachineDetailsPage({ onBack, onNavigateToMaintenance }) {
  const { t } = useLanguage();
  const { selectedMachine, machines, setSelectedMachineId, timeRange, setTimeRange } = useMachineData();

  const [selectedComponentId, setSelectedComponentId] = useState('comp-bearing');

  const compMap = {};
  (selectedMachine.components || []).forEach(c => {
    compMap[c.id] = c;
  });
  const activeComponent = compMap[selectedComponentId] || selectedMachine.components?.[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Top Navigation & Machine Selector */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={onBack}
            className="sentinel-btn-secondary"
            style={{ padding: '0.45rem 0.75rem' }}
          >
            <ArrowLeft style={{ width: '1rem', height: '1rem' }} />
            Back to Overview
          </button>

          {/* Machine Dropdown Switcher */}
          <div style={{ position: 'relative' }}>
            <select
              value={selectedMachine.id}
              onChange={(e) => setSelectedMachineId(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontWeight: 700,
                fontSize: '0.9375rem',
                cursor: 'pointer'
              }}
            >
              {machines.map(m => (
                <option key={m.id} value={m.id}>
                  {m.id} — {m.name} ({m.status})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <SensorPuck3D label={`${selectedMachine.id}-IoT-SENTRY`} />
          <button
            onClick={onNavigateToMaintenance}
            className="sentinel-btn-primary"
          >
            <Wrench style={{ width: '1rem', height: '1rem' }} />
            Raise Maintenance Order
          </button>
        </div>
      </div>

      {/* Machine Summary Bar */}
      <div className="sentinel-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary)' }}>{selectedMachine.id}</span>
            <SeverityBadge severity={selectedMachine.status} />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location: {selectedMachine.location}</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {selectedMachine.name}
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Operation: <strong>{selectedMachine.currentOperation}</strong> • Assigned: {selectedMachine.assignedOperator}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
          <HealthGauge score={selectedMachine.healthScore} size={95} />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.75rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Remaining Safe Runtime:</span>
              <p style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.875rem' }}>
                {selectedMachine.remainingSafeTime}
              </p>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Estimated Repair Time:</span>
              <p style={{ fontWeight: 700, color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                {selectedMachine.estimatedRepairDuration}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Digital Twin Viewer & Interactive Sub-Components */}
      <div className="responsive-grid-details">
        
        {/* 3D Machine Viewer */}
        <div style={{ minWidth: 0, width: '100%' }}>
          <MachineModelViewer3D
            machine={selectedMachine}
            onSelectComponent={setSelectedComponentId}
            selectedComponentId={selectedComponentId}
          />
        </div>

        {/* Interactive Sub-Component Inspector */}
        <div className="sentinel-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Component Health Breakdown
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {selectedMachine.components?.length || 0} Sub-assemblies
            </span>
          </div>

          {/* Component Tabs / List */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '350px' }}>
            {(selectedMachine.components || []).map(comp => {
              const isSelected = selectedComponentId === comp.id;
              return (
                <div
                  key={comp.id}
                  onClick={() => setSelectedComponentId(comp.id)}
                  style={{
                    padding: '0.65rem 0.85rem',
                    borderRadius: '8px',
                    backgroundColor: isSelected ? 'var(--color-primary-light)' : 'var(--bg-surface-subtle)',
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--color-primary)' : 'var(--border-color)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      backgroundColor: comp.status === 'Critical' ? '#ef4444' : comp.status === 'Warning' ? '#f59e0b' : '#10b981'
                    }} />
                    <div>
                      <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: isSelected ? 'var(--color-primary)' : 'var(--text-primary)' }}>
                        {comp.name}
                      </span>
                      <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginLeft: '0.35rem' }}>
                        ({comp.partNumber})
                      </span>
                    </div>
                  </div>

                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: comp.health >= 75 ? '#10b981' : comp.health >= 50 ? '#f59e0b' : '#ef4444' }}>
                    {comp.health}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detected Mechanical & Electrical Issues */}
      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
          Detected Anomalies & Work Order Reasoning
        </h3>

        {selectedMachine.issues?.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
            {selectedMachine.issues.map(issue => (
              <div
                key={issue.id}
                className="sentinel-card"
                style={{
                  padding: '1.25rem',
                  borderLeft: `4px solid ${issue.severity === 'Critical' ? '#ef4444' : '#f59e0b'}`
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: issue.severity === 'Critical' ? '#ef4444' : '#f59e0b', textTransform: 'uppercase' }}>
                    {issue.severity} ISSUE DETECTED
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est Fix: {issue.estimatedFixHours}</span>
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                  {issue.title}
                </h4>

                <div style={{ margin: '0.5rem 0', padding: '0.5rem 0.75rem', borderRadius: '6px', backgroundColor: 'var(--bg-surface-subtle)', fontSize: '0.75rem' }}>
                  <strong style={{ color: 'var(--text-secondary)' }}>Detected Reason:</strong>
                  <p style={{ color: 'var(--text-primary)', marginTop: '0.15rem' }}>{issue.reason}</p>
                </div>

                <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>
                  <strong style={{ color: 'var(--color-primary)' }}>Recommended Action:</strong>
                  <p style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>{issue.recommendedAction}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="sentinel-card" style={{ padding: '1.25rem', textAlign: 'center', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <CheckCircle2 style={{ width: '1.25rem', height: '1.25rem' }} />
            <strong>No active mechanical or electrical defects detected on this machine.</strong>
          </div>
        )}
      </div>

      {/* AI Insight & Explainability Card (Section 12 Requirement) */}
      <div className="sentinel-card" style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-surface-subtle) 100%)',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--color-primary)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles style={{ width: '1.1rem', height: '1.1rem' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {t('aiInsightTitle', 'AI Root Cause & Failure Prediction')}
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t('demoPredictionNotice', 'AI Estimated • Demo Prediction (Not a guaranteed real-world prediction)')}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ padding: '0.35rem 0.75rem', borderRadius: '6px', backgroundColor: 'var(--color-warning-bg)', border: '1px solid var(--color-warning-border)', color: 'var(--color-warning)', fontSize: '0.75rem', fontWeight: 700 }}>
              Risk: {selectedMachine.aiInsight?.riskPercentage}%
            </div>
            <div style={{ padding: '0.35rem 0.75rem', borderRadius: '6px', backgroundColor: 'var(--color-primary-light)', border: '1px solid rgba(56, 189, 248, 0.4)', color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: 700 }}>
              Confidence: {selectedMachine.aiInsight?.confidenceScore}%
            </div>
          </div>
        </div>

        {/* Prediction Statement */}
        <div style={{ padding: '0.85rem 1rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-color)', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {selectedMachine.aiInsight?.prediction}
          </h4>
        </div>

        {/* Why Breakdown */}
        <div style={{ marginBottom: '1rem' }}>
          <h5 style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            {t('whyHeading', 'Diagnostic Reasoning (Why?)')}
          </h5>
          <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            {(selectedMachine.aiInsight?.reasons || []).map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </div>

        {/* Prevention Action */}
        <div style={{ padding: '0.75rem 1rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface)', borderLeft: '4px solid var(--color-primary)' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase' }}>
            {t('recommendedAction', 'Recommended Prevention Action')}
          </span>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>
            {selectedMachine.aiInsight?.preventionProtocol}
          </p>
        </div>
      </div>

      {/* Live Sensor Telemetry Charts (Section 11 Requirement) */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {t('sensorData', 'Real-time Sensor Telemetry')}
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Vibration, Temperature, Current, Line Voltage & Sound telemetry trends
            </p>
          </div>

          {/* Time Range Selector */}
          <div style={{ display: 'flex', gap: '0.35rem', backgroundColor: 'var(--bg-surface)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
            {['1h', '6h', '24h', '7d'].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                style={{
                  padding: '0.35rem 0.65rem',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: timeRange === range ? 'var(--color-primary)' : 'transparent',
                  color: timeRange === range ? '#ffffff' : 'var(--text-secondary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Charts Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
          <TelemetryChart
            title="Temperature Sensor"
            value={selectedMachine.sensors.temperature.value}
            unit={selectedMachine.sensors.temperature.unit}
            baseline={selectedMachine.sensors.temperature.baseline}
            threshold={selectedMachine.sensors.temperature.threshold}
            trend={selectedMachine.sensors.temperature.trend}
            status={selectedMachine.sensors.temperature.status}
            timeRange={timeRange}
            color="#ef4444"
          />

          <TelemetryChart
            title="Vibration Velocity (RMS)"
            value={selectedMachine.sensors.vibration.value}
            unit={selectedMachine.sensors.vibration.unit}
            baseline={selectedMachine.sensors.vibration.baseline}
            threshold={selectedMachine.sensors.vibration.threshold}
            trend={selectedMachine.sensors.vibration.trend}
            status={selectedMachine.sensors.vibration.status}
            timeRange={timeRange}
            color="#0284c7"
          />

          <TelemetryChart
            title="Motor Current Draw"
            value={selectedMachine.sensors.current.value}
            unit={selectedMachine.sensors.current.unit}
            baseline={selectedMachine.sensors.current.baseline}
            threshold={selectedMachine.sensors.current.threshold}
            trend={selectedMachine.sensors.current.trend}
            status={selectedMachine.sensors.current.status}
            timeRange={timeRange}
            color="#f59e0b"
          />

          <TelemetryChart
            title="Line Voltage"
            value={selectedMachine.sensors.voltage.value}
            unit={selectedMachine.sensors.voltage.unit}
            baseline={selectedMachine.sensors.voltage.baseline}
            threshold={selectedMachine.sensors.voltage.threshold}
            trend={selectedMachine.sensors.voltage.trend}
            status={selectedMachine.sensors.voltage.status}
            timeRange={timeRange}
            color="#10b981"
          />

          <TelemetryChart
            title="Acoustic Noise"
            value={selectedMachine.sensors.sound.value}
            unit={selectedMachine.sensors.sound.unit}
            baseline={selectedMachine.sensors.sound.baseline}
            threshold={selectedMachine.sensors.sound.threshold}
            trend={selectedMachine.sensors.sound.trend}
            status={selectedMachine.sensors.sound.status}
            timeRange={timeRange}
            color="#8b5cf6"
          />
        </div>
      </div>
    </div>
  );
}
