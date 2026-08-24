import React, { useState } from 'react';
import { 
  HardHat, 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  Search, 
  Eye, 
  CheckCircle2, 
  XCircle,
  Video,
  Radio,
  Clock
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMachineData } from '../context/MachineDataContext';
import CameraMonitoringView from '../components/safety/CameraMonitoringView';
import SafetyAlertModal from '../components/safety/SafetyAlertModal';
import SeverityBadge from '../components/common/SeverityBadge';

export default function WorkerDetailsPage() {
  const { t } = useLanguage();
  const { workers, safetyEvents, activeSafetyModalEvent, setActiveSafetyModalEvent, acknowledgeSafetyAlert, resolveSafetyAlert } = useMachineData();

  const [searchQuery, setSearchQuery] = useState('');
  const [shiftFilter, setShiftFilter] = useState('All');

  const filteredWorkers = workers.filter(w => {
    const matchesShift = shiftFilter === 'All' || w.shift.toLowerCase().includes(shiftFilter.toLowerCase());
    const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          w.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          w.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          w.zone.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesShift && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
          {t('workerSafetyCenter', 'Worker Safety Center')}
        </h2>
        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          Real-time workforce PPE monitoring, zone access control, and CCTV computer vision sentry
        </p>
      </div>

      {/* 4 Safety KPI Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))', gap: '0.75rem' }}>
        <div className="sentinel-card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Workers Present Today</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.25rem' }}>34</h3>
          <p style={{ fontSize: '0.7rem', color: '#10b981', marginTop: '0.25rem' }}>100% biometric verified</p>
        </div>

        <div className="sentinel-card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Workers on Shift</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '0.25rem' }}>28</h3>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Morning Shift (06:00 - 14:30)</p>
        </div>

        <div className="sentinel-card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Workers Outside Safe Zone</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ef4444', marginTop: '0.25rem' }}>2</h3>
          <p style={{ fontSize: '0.7rem', color: '#ef4444', marginTop: '0.25rem' }}>Chemical & CNC perimeter</p>
        </div>

        <div className="sentinel-card" style={{ padding: '1rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Active Safety Alerts</span>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f59e0b', marginTop: '0.25rem' }}>
            {safetyEvents.filter(s => s.status === 'Active').length}
          </h3>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Immediate response requested</p>
        </div>
      </div>

      {/* Simulated Live CCTV Computer Vision Monitoring Section (Section 17 Requirement) */}
      <CameraMonitoringView onTriggerAlertModal={setActiveSafetyModalEvent} />

      {/* Worker Roster & PPE Compliance Table (Section 16 Requirement) */}
      <div className="sentinel-card" style={{ padding: '1.25rem' }}>
        
        {/* Table Top Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Workforce Roster & PPE Sentry Audit
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Non-intrusive safety gear compliance verified by edge vision
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Shift filter */}
            <div style={{ display: 'flex', gap: '0.25rem', backgroundColor: 'var(--bg-surface-subtle)', padding: '0.25rem', borderRadius: '6px' }}>
              {['All', 'Morning', 'Evening'].map(shift => (
                <button
                  key={shift}
                  onClick={() => setShiftFilter(shift)}
                  style={{
                    padding: '0.3rem 0.6rem',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: shiftFilter === shift ? 'var(--color-primary)' : 'transparent',
                    color: shiftFilter === shift ? '#ffffff' : 'var(--text-secondary)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {shift}
                </button>
              ))}
            </div>

            {/* Search */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '220px' }}>
              <Search style={{ position: 'absolute', left: '0.6rem', top: '50%', transform: 'translateY(-50%)', width: '0.9rem', height: '0.9rem', color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search worker ID / name..."
                className="sentinel-input"
                style={{ paddingLeft: '2rem', height: '32px', fontSize: '0.75rem' }}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="responsive-table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface-subtle)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Worker</th>
                <th style={{ padding: '0.75rem 1rem' }}>Shift & Role</th>
                <th style={{ padding: '0.75rem 1rem' }}>Department & Zone</th>
                <th style={{ padding: '0.75rem 1rem' }}>Entry Time</th>
                <th style={{ padding: '0.75rem 1rem' }}>PPE Checklist</th>
                <th style={{ padding: '0.75rem 1rem' }}>Safety Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredWorkers.map(w => (
                <tr key={w.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  {/* Worker Name & Avatar */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <img
                        src={w.avatar}
                        alt={w.name}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                      />
                      <div>
                        <span style={{ fontWeight: 700, color: 'var(--text-primary)', display: 'block' }}>{w.name}</span>
                        <span style={{ fontSize: '0.6875rem', color: 'var(--color-primary)', fontWeight: 600 }}>{w.id}</span>
                      </div>
                    </div>
                  </td>

                  {/* Shift & Role */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600, display: 'block' }}>{w.role}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{w.shift?.split(' ')[0]}</span>
                  </td>

                  {/* Department */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ color: 'var(--text-primary)', display: 'block' }}>{w.department}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{w.zone}</span>
                  </td>

                  {/* Entry Time */}
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)' }}>
                    {w.entryTime}
                  </td>

                  {/* PPE Checklist Icons */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                      <span title={w.ppeCompliance.helmet ? "Helmet Pass" : "Helmet Missing"} style={{ fontSize: '0.75rem', color: w.ppeCompliance.helmet ? '#10b981' : '#ef4444' }}>
                        ⛑️ {w.ppeCompliance.helmet ? '✓' : '✗'}
                      </span>
                      <span title={w.ppeCompliance.safetyGlasses ? "Glasses Pass" : "Glasses Missing"} style={{ fontSize: '0.75rem', color: w.ppeCompliance.safetyGlasses ? '#10b981' : '#ef4444' }}>
                        🥽 {w.ppeCompliance.safetyGlasses ? '✓' : '✗'}
                      </span>
                      <span title={w.ppeCompliance.highVisVest ? "Vest Pass" : "Vest Missing"} style={{ fontSize: '0.75rem', color: w.ppeCompliance.highVisVest ? '#10b981' : '#ef4444' }}>
                        🦺 {w.ppeCompliance.highVisVest ? '✓' : '✗'}
                      </span>
                      <span title={w.ppeCompliance.safetyBoots ? "Boots Pass" : "Boots Missing"} style={{ fontSize: '0.75rem', color: w.ppeCompliance.safetyBoots ? '#10b981' : '#ef4444' }}>
                        👢 {w.ppeCompliance.safetyBoots ? '✓' : '✗'}
                      </span>
                    </div>
                  </td>

                  {/* Safety Status */}
                  <td style={{ padding: '0.75rem 1rem' }}>
                    <SeverityBadge
                      severity={w.status === 'Danger' ? 'Critical' : w.status === 'Caution' ? 'Warning' : 'Healthy'}
                      label={w.safetyStatus}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Safety Alert Modal */}
      {activeSafetyModalEvent && (
        <SafetyAlertModal
          event={activeSafetyModalEvent}
          onClose={() => setActiveSafetyModalEvent(null)}
          onAcknowledge={acknowledgeSafetyAlert}
          onResolve={resolveSafetyAlert}
        />
      )}
    </div>
  );
}
