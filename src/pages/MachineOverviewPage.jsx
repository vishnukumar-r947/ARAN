import React, { useState } from 'react';
import { Cpu, Search, Filter, Layers, Clock, AlertTriangle, CheckCircle2, ArrowRight, LayoutGrid, List } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMachineData } from '../context/MachineDataContext';
import SeverityBadge from '../components/common/SeverityBadge';
import HealthGauge from '../components/common/HealthGauge';

export default function MachineOverviewPage({ onSelectMachine }) {
  const { t } = useLanguage();
  const { machines, setSelectedMachineId } = useMachineData();

  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'

  const filteredMachines = machines.filter(m => {
    const matchesStatus = filterStatus === 'All' 
      ? true 
      : filterStatus === 'Healthy' 
        ? (m.status === 'Running' && m.healthScore >= 75)
        : filterStatus === 'Warning'
          ? (m.status === 'Warning')
          : filterStatus === 'Critical'
            ? (m.status === 'Critical')
            : filterStatus === 'Running'
              ? (m.status === 'Running')
              : true;

    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.currentOperation.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const filterButtons = ['All', 'Healthy', 'Warning', 'Critical', 'Running'];

  const handleMachineClick = (id) => {
    setSelectedMachineId(id);
    onSelectMachine(id);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Header & Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {t('navMachineOverview', 'Machine Overview')}
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Real-time status and operational health of all 12 manufacturing assets
          </p>
        </div>

        {/* View Mode Switcher */}
        <div style={{ display: 'flex', gap: '0.35rem', backgroundColor: 'var(--bg-surface)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <button
            onClick={() => setViewMode('grid')}
            style={{
              padding: '0.4rem 0.6rem',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: viewMode === 'grid' ? 'var(--color-primary-light)' : 'transparent',
              color: viewMode === 'grid' ? 'var(--color-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              fontWeight: 600
            }}
          >
            <LayoutGrid style={{ width: '0.9rem', height: '0.9rem' }} /> Grid
          </button>
          <button
            onClick={() => setViewMode('table')}
            style={{
              padding: '0.4rem 0.6rem',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: viewMode === 'table' ? 'var(--color-primary-light)' : 'transparent',
              color: viewMode === 'table' ? 'var(--color-primary)' : 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              fontWeight: 600
            }}
          >
            <List style={{ width: '0.9rem', height: '0.9rem' }} /> Table
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
        
        {/* Status Filter Buttons */}
        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
          {filterButtons.map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: filterStatus === status ? 'var(--color-primary)' : 'var(--border-color)',
                backgroundColor: filterStatus === status ? 'var(--color-primary)' : 'var(--bg-surface)',
                color: filterStatus === status ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '280px', flex: '1 1 200px' }}>
          <Search style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', width: '1rem', height: '1rem', color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID, operation..."
            className="sentinel-input"
            style={{ paddingLeft: '2.25rem', fontSize: '0.8125rem' }}
          />
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '1.25rem' }}>
          {filteredMachines.map(m => (
            <div
              key={m.id}
              className="sentinel-card"
              onClick={() => handleMachineClick(m.id)}
              style={{
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <div>
                {/* Card Top */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.2rem' }}>
                      <span style={{ fontSize: '0.8125rem', fontWeight: 800, color: 'var(--color-primary)' }}>{m.id}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>• {m.category}</span>
                    </div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
                      {m.name}
                    </h3>
                  </div>

                  <SeverityBadge severity={m.status} />
                </div>

                {/* Current Operation */}
                <div style={{ padding: '0.5rem 0.65rem', borderRadius: '6px', backgroundColor: 'var(--bg-surface-subtle)', marginBottom: '0.85rem' }}>
                  <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    Current Operation
                  </span>
                  <p style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                    {m.currentOperation}
                  </p>
                </div>

                {/* Metrics Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.75rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Health Score:</span>
                    <strong style={{ color: m.healthScore >= 75 ? '#10b981' : m.healthScore >= 50 ? '#f59e0b' : '#ef4444', marginLeft: '0.35rem' }}>
                      {m.healthScore}%
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Risk Level:</span>
                    <strong style={{ color: m.riskLevel === 'Low' ? '#10b981' : m.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444', marginLeft: '0.35rem' }}>
                      {m.riskLevel}
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Operating Time:</span>
                    <strong style={{ color: 'var(--text-primary)', marginLeft: '0.35rem' }}>{m.operatingHours} hrs</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Safe Time:</span>
                    <strong style={{ color: 'var(--text-primary)', marginLeft: '0.35rem' }}>{m.remainingSafeTime?.split(' ')[0]} d</strong>
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--color-primary)', fontSize: '0.8125rem', fontWeight: 600 }}>
                <span>Inspect 3D Digital Twin</span>
                <ArrowRight style={{ width: '1rem', height: '1rem' }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="sentinel-card responsive-table-container">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8125rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface-subtle)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '0.85rem 1rem' }}>ID & Name</th>
                <th style={{ padding: '0.85rem 1rem' }}>Type</th>
                <th style={{ padding: '0.85rem 1rem' }}>Operation</th>
                <th style={{ padding: '0.85rem 1rem' }}>Status</th>
                <th style={{ padding: '0.85rem 1rem' }}>Health</th>
                <th style={{ padding: '0.85rem 1rem' }}>Risk</th>
                <th style={{ padding: '0.85rem 1rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMachines.map(m => (
                <tr
                  key={m.id}
                  onClick={() => handleMachineClick(m.id)}
                  style={{ borderBottom: '1px solid var(--border-color)', cursor: 'pointer' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    <span style={{ color: 'var(--color-primary)', marginRight: '0.4rem' }}>{m.id}</span>
                    {m.name}
                  </td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--text-secondary)' }}>{m.type}</td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--text-primary)' }}>{m.currentOperation}</td>
                  <td style={{ padding: '0.85rem 1rem' }}><SeverityBadge severity={m.status} /></td>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: m.healthScore >= 75 ? '#10b981' : m.healthScore >= 50 ? '#f59e0b' : '#ef4444' }}>
                    {m.healthScore}%
                  </td>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: m.riskLevel === 'Low' ? '#10b981' : m.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444' }}>
                    {m.riskLevel}
                  </td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--color-primary)', fontWeight: 600 }}>
                    Inspect →
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
