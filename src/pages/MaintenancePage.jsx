import React, { useState } from 'react';
import { 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  User, 
  ArrowRight, 
  ShieldAlert, 
  Plus,
  Lock,
  Sparkles,
  Bot
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { useMachineData } from '../context/MachineDataContext';
import MaintenanceChatbot from '../components/chatbot/MaintenanceChatbot';
import SeverityBadge from '../components/common/SeverityBadge';

export default function MaintenancePage() {
  const { t } = useLanguage();
  const { maintenanceTickets, advanceMaintenanceStatus, assignTicketEngineer, selectedMachine } = useMachineData();

  const [filterTab, setFilterTab] = useState('All');
  const [selectedTicketId, setSelectedTicketId] = useState(maintenanceTickets[0]?.id || null);

  const statusWorkflow = ['Detected', 'Inspection Required', 'Assigned', 'Under Repair', 'Testing', 'Completed'];

  const filteredTickets = maintenanceTickets.filter(ticket => {
    if (filterTab === 'All') return true;
    if (filterTab === 'Pending') return ticket.status !== 'Completed';
    if (filterTab === 'Critical') return ticket.severity === 'Critical';
    if (filterTab === 'Completed') return ticket.status === 'Completed';
    return true;
  });

  const selectedTicket = maintenanceTickets.find(t => t.id === selectedTicketId) || maintenanceTickets[0];

  const handleAdvanceStatus = (ticketId) => {
    advanceMaintenanceStatus(ticketId);
    if (selectedTicket?.status === 'Testing') {
      // Trigger celebration on completing maintenance
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.1 }}>
            {t('maintenanceCenter', 'Industrial Maintenance Center')}
          </h2>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Convert AI machine warnings into verified work orders & enforce technician safety protocols
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.35rem', backgroundColor: 'var(--bg-surface)', padding: '0.25rem', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          {['All', 'Pending', 'Critical', 'Completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilterTab(tab)}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: '6px',
                border: 'none',
                backgroundColor: filterTab === tab ? 'var(--color-primary)' : 'transparent',
                color: filterTab === tab ? '#ffffff' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Work Orders List + Active Ticket Detail & Workflow State Machine */}
      <div className="responsive-grid-2col">
        
        {/* Left: Work Orders List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 0 }}>
          {filteredTickets.map(ticket => {
            const isSelected = selectedTicketId === ticket.id;
            return (
              <div
                key={ticket.id}
                className="sentinel-card"
                onClick={() => setSelectedTicketId(ticket.id)}
                style={{
                  padding: '1rem',
                  borderLeft: `4px solid ${ticket.severity === 'Critical' ? '#ef4444' : ticket.severity === 'Warning' ? '#f59e0b' : '#10b981'}`,
                  borderColor: isSelected ? 'var(--color-primary)' : 'var(--border-color)',
                  backgroundColor: isSelected ? 'var(--color-primary-light)' : 'var(--bg-card)',
                  cursor: 'pointer',
                  width: '100%',
                  overflowWrap: 'break-word',
                  wordBreak: 'break-word'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-primary)' }}>{ticket.id}</span>
                  <SeverityBadge severity={ticket.severity} label={ticket.status} />
                </div>

                <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2, overflowWrap: 'break-word' }}>
                  {ticket.machineName}
                </h4>

                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem', overflowWrap: 'break-word' }}>
                  {ticket.issue}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.6rem', flexWrap: 'wrap', gap: '0.4rem' }}>
                  <span>Assigned: <strong>{ticket.assignedEngineer?.split(' ')[0] || 'Unassigned'}</strong></span>
                  <span>Est: {ticket.estimatedRepairTime}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Active Ticket Workflow Pipeline & Details */}
        {selectedTicket && (
          <div className="sentinel-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', minWidth: 0, width: '100%' }}>
            
            {/* Ticket Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--color-primary)' }}>{selectedTicket.id}</span>
                  <SeverityBadge severity={selectedTicket.severity} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created: {selectedTicket.createdAt}</span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', overflowWrap: 'break-word', wordBreak: 'break-word' }}>
                  {selectedTicket.machineName} ({selectedTicket.machineId})
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem', overflowWrap: 'break-word' }}>
                  {selectedTicket.issue}
                </p>
              </div>

              {selectedTicket.lotoRequired && (
                <div style={{ padding: '0.4rem 0.75rem', borderRadius: '6px', backgroundColor: 'var(--color-critical-bg)', border: '1px solid var(--color-critical-border)', color: 'var(--color-critical)', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
                  <Lock style={{ width: '0.85rem', height: '0.85rem' }} />
                  {t('safetyLotoRequired', 'LOTO Mandatory')}
                </div>
              )}
            </div>

            {/* 6-Stage Interactive Maintenance Workflow Progress Bar */}
            <div style={{ width: '100%', overflow: 'hidden' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Maintenance Workflow State
              </span>

              <div className="responsive-workflow-stepper">
                {statusWorkflow.map((step, idx) => {
                  const currentIdx = statusWorkflow.indexOf(selectedTicket.status);
                  const isDone = idx <= currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <div
                      key={step}
                      style={{
                        padding: '0.5rem 0.25rem',
                        borderRadius: '6px',
                        backgroundColor: isCurrent ? 'var(--color-primary)' : isDone ? 'var(--color-primary-light)' : 'var(--bg-surface-subtle)',
                        color: isCurrent ? '#ffffff' : isDone ? 'var(--color-primary)' : 'var(--text-muted)',
                        textAlign: 'center',
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        border: '1px solid',
                        borderColor: isCurrent ? 'var(--color-primary)' : isDone ? 'var(--color-primary)' : 'var(--border-color)',
                        transition: 'all 0.2s ease',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      <div style={{ fontSize: '0.625rem', opacity: 0.8 }}>Step {idx + 1}</div>
                      <div style={{ marginTop: '0.1rem', fontSize: '0.6875rem' }}>{step}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Qualification & Safety Guardrail Notice (Section 13 Requirement) */}
            <div className="responsive-form-2col">
              <div style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  {t('canOperatorHandle', 'Can Machine Operator Handle?')}
                </span>
                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: selectedTicket.canOperatorHandle ? '#10b981' : '#ef4444', marginTop: '0.2rem' }}>
                  {selectedTicket.canOperatorHandle ? 'YES (Qualified Machine Operator)' : 'NO — Certified Engineer Required'}
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  {selectedTicket.qualification}
                </p>
              </div>

              <div style={{ padding: '0.85rem', borderRadius: '8px', backgroundColor: 'var(--bg-surface-subtle)', border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Operator Safety Lockout Notice
                </span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-primary)', marginTop: '0.25rem', lineHeight: 1.4 }}>
                  {selectedTicket.operatorSafetyNotice}
                </p>
              </div>
            </div>

            {/* Spare Parts Required */}
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Required Spare Parts
              </span>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
                {(selectedTicket.requiredSpareParts || []).map((part, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '0.3rem 0.65rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--bg-surface-subtle)',
                      border: '1px solid var(--border-color)',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)'
                    }}
                  >
                    📦 {part}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons to Advance State */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
              {selectedTicket.status === 'Detected' && (
                <button
                  onClick={() => handleAdvanceStatus(selectedTicket.id)}
                  className="sentinel-btn-primary"
                >
                  <Wrench style={{ width: '1rem', height: '1rem' }} />
                  Request Engineer Inspection
                </button>
              )}

              {selectedTicket.status === 'Inspection Required' && (
                <button
                  onClick={() => handleAdvanceStatus(selectedTicket.id)}
                  className="sentinel-btn-primary"
                >
                  <User style={{ width: '1rem', height: '1rem' }} />
                  {t('assignEngineerBtn', 'Assign Lead Engineer')}
                </button>
              )}

              {selectedTicket.status === 'Assigned' && (
                <button
                  onClick={() => handleAdvanceStatus(selectedTicket.id)}
                  className="sentinel-btn-primary"
                >
                  <Wrench style={{ width: '1rem', height: '1rem' }} />
                  {t('startRepairBtn', 'Start Repair Protocol')}
                </button>
              )}

              {selectedTicket.status === 'Under Repair' && (
                <button
                  onClick={() => handleAdvanceStatus(selectedTicket.id)}
                  className="sentinel-btn-primary"
                  style={{ backgroundColor: '#f59e0b' }}
                >
                  <Clock style={{ width: '1rem', height: '1rem' }} />
                  Submit for Quality Testing
                </button>
              )}

              {selectedTicket.status === 'Testing' && (
                <button
                  onClick={() => handleAdvanceStatus(selectedTicket.id)}
                  className="sentinel-btn-primary"
                  style={{ backgroundColor: '#10b981' }}
                >
                  <CheckCircle2 style={{ width: '1rem', height: '1rem' }} />
                  {t('completeMaintenanceBtn', 'Pass Testing & Complete Maintenance')}
                </button>
              )}

              {selectedTicket.status === 'Completed' && (
                <div style={{ padding: '0.5rem 1rem', borderRadius: '8px', backgroundColor: 'var(--color-healthy-bg)', color: 'var(--color-healthy)', fontWeight: 700, fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 style={{ width: '1.1rem', height: '1.1rem' }} />
                  Maintenance Completed & Machine Restored to Full Production
                </div>
              )}
            </div>

            {/* Audit History Timeline */}
            <div style={{ marginTop: '0.5rem' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                Maintenance Audit History
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem' }}>
                {(selectedTicket.history || []).map((h, idx) => (
                  <div key={idx} style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{h.timestamp}</span>
                    <span>[{h.step}]</span>
                    <span>• {h.user}: {h.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Embedded Multilingual AI Maintenance Chatbot (Section 15 Requirement) */}
      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
          ARAN Maintenance Assistant
        </h3>
        <MaintenanceChatbot machine={selectedMachine} />
      </div>
    </div>
  );
}
