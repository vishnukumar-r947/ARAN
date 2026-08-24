import React from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Layers, 
  Wrench, 
  HardHat, 
  Settings, 
  Lock, 
  Radio, 
  AlertCircle,
  Activity
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useMachineData } from '../../context/MachineDataContext';

export default function Sidebar({ currentRoute, onNavigate }) {
  const { isOwner, isManager } = useAuth();
  const { t } = useLanguage();
  const { stats, safetyEvents, maintenanceTickets } = useMachineData();

  const pendingTicketsCount = maintenanceTickets.filter(m => m.status !== 'Completed').length;
  const activeSafetyAlertsCount = safetyEvents.filter(s => s.status === 'Active').length;

  const navItems = [
    {
      id: 'dashboard',
      label: t('navDashboard', 'Dashboard'),
      icon: LayoutDashboard,
      ownerOnly: true
    },
    {
      id: 'machine-overview',
      label: t('navMachineOverview', 'Machine Overview'),
      icon: Cpu,
      ownerOnly: true,
      badge: stats.warning + stats.critical > 0 ? `${stats.warning + stats.critical} Alert` : null,
      badgeColor: stats.critical > 0 ? 'var(--color-critical)' : 'var(--color-warning)'
    },
    {
      id: 'machine-details',
      label: t('navMachineDetails', 'Machine Details'),
      icon: Layers,
      ownerOnly: true
    },
    {
      id: 'maintenance',
      label: t('navMaintenance', 'Maintenance Center'),
      icon: Wrench,
      ownerOnly: false,
      badge: pendingTicketsCount > 0 ? `${pendingTicketsCount}` : null,
      badgeColor: 'var(--color-primary)'
    },
    {
      id: 'worker-details',
      label: t('navWorkerDetails', 'Worker Safety Center'),
      icon: HardHat,
      ownerOnly: false,
      badge: activeSafetyAlertsCount > 0 ? `${activeSafetyAlertsCount}` : null,
      badgeColor: 'var(--color-critical)'
    },
    {
      id: 'settings',
      label: t('navSettings', 'Settings'),
      icon: Settings,
      ownerOnly: false
    }
  ];

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      backgroundColor: 'var(--bg-surface)',
      borderRight: '1px solid var(--border-color)',
      height: 'calc(100vh - var(--header-height))',
      position: 'sticky',
      top: 'var(--header-height)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '1.25rem 0.85rem'
    }}>
      {/* Top Navigation Links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        <div style={{ padding: '0 0.5rem 0.5rem 0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
          <p style={{ fontSize: '0.6875rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {isOwner ? 'OWNER PORTAL' : 'SUPERVISOR PORTAL'}
          </p>
        </div>

        {navItems.map(item => {
          const isRestrictedForManager = item.ownerOnly && isManager;
          const isActive = currentRoute === item.id;
          const Icon = item.icon;

          // If Manager, DO NOT SHOW owner-only navigation items in sidebar!
          if (isRestrictedForManager) {
            return null;
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.625rem 0.85rem',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: isActive ? 'var(--color-primary-light)' : 'transparent',
                color: isActive ? 'var(--color-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                textAlign: 'left'
              }}
              onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-surface-subtle)'; }}
              onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Icon style={{ width: '1.15rem', height: '1.15rem', color: isActive ? 'var(--color-primary)' : 'var(--text-muted)' }} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span style={{
                  padding: '0.15rem 0.45rem',
                  borderRadius: '9999px',
                  backgroundColor: item.badgeColor || 'var(--color-primary)',
                  color: '#ffffff',
                  fontSize: '0.6875rem',
                  fontWeight: 700
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Health & Node Status Card */}
      <div className="sentinel-card" style={{ padding: '0.85rem', backgroundColor: 'var(--bg-surface-subtle)', borderRadius: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            <Activity style={{ width: '0.85rem', height: '0.85rem', color: '#10b981' }} />
            <span>Telemetry Sentry</span>
          </div>
          <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#10b981' }}>
            ONLINE
          </span>
        </div>

        <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
          12 Machine nodes active • 34 Workers checked in
        </div>
      </div>
    </aside>
  );
}
