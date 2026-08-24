import React from 'react';
import { 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  Users, 
  ShieldAlert, 
  Activity, 
  Wrench, 
  ArrowRight,
  TrendingUp,
  Zap,
  Thermometer,
  Radio
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useMachineData } from '../context/MachineDataContext';
import StatCard from '../components/common/StatCard';
import HealthGauge from '../components/common/HealthGauge';
import SeverityBadge from '../components/common/SeverityBadge';
import TelemetryChart from '../components/common/TelemetryChart';
import IndustrialBackground3D from '../components/3d/IndustrialBackground3D';

export default function OwnerDashboard({ onNavigate }) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { stats, machines, safetyEvents, maintenanceTickets, setSelectedMachineId } = useMachineData();

  const warningMachines = machines.filter(m => m.status === 'Warning' || m.status === 'Critical');
  const activeSafetyEvents = safetyEvents.filter(s => s.status === 'Active');
  const pendingMaintenance = maintenanceTickets.filter(m => m.status !== 'Completed');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
      {/* 3D Ambient Industrial Background */}
      <IndustrialBackground3D />
      
      {/* Top Banner */}
      <div className="sentinel-card" style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-surface-subtle) 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              MSME Plant Intelligence
            </span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.organization}</span>
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            ARAN — {t('tagline', 'Predict. Protect. Prevent.')}
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
            Automated Machine Health Diagnostics, Sentry Vibration Telemetry & Worker Safety
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => onNavigate('machine-overview')}
            className="sentinel-btn-primary"
          >
            <Cpu style={{ width: '1rem', height: '1rem' }} />
            {t('navMachineOverview', 'View 12 Machines')}
          </button>
        </div>
      </div>

      {/* 6 Key Stat KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '0.75rem' }}>
        <StatCard
          title={t('totalMachines', 'Total Machines')}
          value={stats.totalMachines}
          subtitle="Connected ESP32 nodes"
          icon={Cpu}
          status="normal"
          onClick={() => onNavigate('machine-overview')}
        />

        <StatCard
          title={t('healthyMachines', 'Healthy Machines')}
          value={stats.healthy}
          subtitle="Operating nominal"
          icon={CheckCircle2}
          status="healthy"
          onClick={() => onNavigate('machine-overview')}
        />

        <StatCard
          title={t('warningMachines', 'Warning Machines')}
          value={stats.warning}
          subtitle="Vibration/thermal drift"
          icon={AlertTriangle}
          status="warning"
          trend="up"
          trendValue="+1 today"
          onClick={() => onNavigate('machine-overview')}
        />

        <StatCard
          title={t('criticalMachines', 'Critical Machines')}
          value={stats.critical}
          subtitle="Immediate LOTO required"
          icon={AlertCircle}
          status="critical"
          onClick={() => onNavigate('machine-overview')}
        />

        <StatCard
          title={t('workersPresent', 'Workers Present')}
          value={stats.workersPresent}
          subtitle="3 Shift rotations"
          icon={Users}
          status="normal"
          onClick={() => onNavigate('worker-details')}
        />

        <StatCard
          title={t('activeAlerts', 'Active Alerts')}
          value={stats.activeAlerts}
          subtitle="Safety & Machine alarms"
          icon={ShieldAlert}
          status={stats.activeAlerts > 0 ? "critical" : "healthy"}
          onClick={() => onNavigate('worker-details')}
        />
      </div>

      {/* Middle Row: Overall Plant Health Gauge + Machine Status Grid Preview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem' }}>
        
        {/* Plant Health Index & Sentry Status */}
        <div className="sentinel-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {t('factoryHealthIndex', 'Overall Plant Health')}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Radio style={{ width: '0.85rem', height: '0.85rem' }} /> SENTRY ACTIVE
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '1rem 0', flexWrap: 'wrap', gap: '1rem' }}>
            <HealthGauge score={stats.plantHealthScore} size={130} label="Plant Aggregate Score" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PPE Compliance Rate</span>
                <p style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>{stats.ppeComplianceRate}%</p>
              </div>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Avg Safe Runtime</span>
                <p style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>22.4 Days</p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '0.85rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', flexWrap: 'wrap', gap: '0.4rem' }}>
            <span>Telemetry baseline: ISO 10816-3</span>
            <span>Next audit: In 4 days</span>
          </div>
        </div>

        {/* Live Machine Health Matrix */}
        <div className="sentinel-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Critical & Warning Machine Sentry
            </h3>
            <button
              onClick={() => onNavigate('machine-overview')}
              style={{ fontSize: '0.75rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
            >
              View All ({machines.length}) →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {warningMachines.slice(0, 3).map(m => (
              <div
                key={m.id}
                onClick={() => { setSelectedMachineId(m.id); onNavigate('machine-details'); }}
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-surface-subtle)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.8125rem', color: 'var(--text-primary)' }}>{m.id}</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{m.shortName}</span>
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {m.currentOperation}
                  </p>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <SeverityBadge severity={m.status} label={`${m.status} (${m.healthScore}%)`} />
                  <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Safe: {m.remainingSafeTime}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Plant Telemetry Real-time Trends */}
      <div>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
          Factory Telemetry Live Trends
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1rem' }}>
          <TelemetryChart
            title="CNC Bay Vibration Index"
            value={4.85}
            unit="mm/s"
            baseline={1.8}
            threshold={4.5}
            trend="up"
            status="critical"
            color="#ef4444"
          />

          <TelemetryChart
            title="Plant Power Draw Load"
            value={286.4}
            unit="kW"
            baseline={240.0}
            threshold={340.0}
            trend="steady"
            status="healthy"
            color="#0284c7"
          />

          <TelemetryChart
            title="Chemical Pump Temperature"
            value={78.9}
            unit="°C"
            baseline={45.0}
            threshold={70.0}
            trend="up"
            status="critical"
            color="#f59e0b"
          />
        </div>
      </div>

      {/* Bottom 2 Columns: Recent Safety Alerts + Maintenance Pipeline */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '1.25rem' }}>
        
        {/* Worker Safety Feed */}
        <div className="sentinel-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldAlert style={{ width: '1.1rem', height: '1.1rem', color: 'var(--color-critical)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Active Worker Safety Alerts
              </h3>
            </div>
            <button onClick={() => onNavigate('worker-details')} style={{ fontSize: '0.75rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              Safety Center →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {activeSafetyEvents.map(evt => (
              <div
                key={evt.id}
                onClick={() => onNavigate('worker-details')}
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--color-critical-bg)',
                  border: '1px solid var(--color-critical-border)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--color-critical)' }}>
                    {evt.issue}
                  </span>
                  <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{evt.timestamp}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  Worker: <strong>{evt.workerName}</strong> ({evt.workerId}) • {evt.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance Pipeline Overview */}
        <div className="sentinel-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Wrench style={{ width: '1.1rem', height: '1.1rem', color: 'var(--color-primary)' }} />
              <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Maintenance Work Order Pipeline
              </h3>
            </div>
            <button onClick={() => onNavigate('maintenance')} style={{ fontSize: '0.75rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>
              Maintenance Center →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {pendingMaintenance.slice(0, 3).map(ticket => (
              <div
                key={ticket.id}
                onClick={() => onNavigate('maintenance')}
                style={{
                  padding: '0.75rem',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-surface-subtle)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {ticket.id} • {ticket.machineName}
                  </span>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    {ticket.issue}
                  </p>
                </div>
                <SeverityBadge severity={ticket.severity} label={ticket.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
