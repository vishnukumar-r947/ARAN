import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import AccessDenied from './components/layout/AccessDenied';
import NotificationDrawer from './components/layout/NotificationDrawer';
import SafetyAlertModal from './components/safety/SafetyAlertModal';

import IntroSplashPage from './pages/IntroSplashPage';
import LoginPage from './pages/LoginPage';
import OwnerDashboard from './pages/OwnerDashboard';
import MachineOverviewPage from './pages/MachineOverviewPage';
import MachineDetailsPage from './pages/MachineDetailsPage';
import MaintenancePage from './pages/MaintenancePage';
import WorkerDetailsPage from './pages/WorkerDetailsPage';
import SettingsPage from './pages/SettingsPage';
import IndustrialBackground3D from './components/3d/IndustrialBackground3D';

export default function App() {
  const { isAuthenticated, isOwner, isManager, hasCompletedIntro } = useAuth();
  
  // Navigation Route State
  const [currentRoute, setCurrentRoute] = useState('dashboard');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [activeModalEvent, setActiveModalEvent] = useState(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // 1. If intro not completed, show 3-second 3D Intro Splash
  if (!hasCompletedIntro) {
    return <IntroSplashPage />;
  }

  // 2. If not authenticated, show Login Page
  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={() => setCurrentRoute(isOwner ? 'dashboard' : 'maintenance')} />;
  }

  // Protected Route Guard for Managers
  const isOwnerOnlyRoute = ['dashboard', 'machine-overview', 'machine-details'].includes(currentRoute);
  const isUnauthorized = isManager && isOwnerOnlyRoute;

  const navigateTo = (route) => {
    setCurrentRoute(route);
    setMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-main)', position: 'relative', width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      {/* Global 3D Industrial Factory Background */}
      <IndustrialBackground3D />
      
      {/* Top Navbar */}
      <Navbar
        onOpenNotifications={() => setNotificationsOpen(true)}
        onNavigate={navigateTo}
        onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
      />

      {/* Main Layout Body */}
      <div style={{ display: 'flex', flex: 1, minHeight: 'calc(100vh - var(--header-height))', position: 'relative', zIndex: 1, width: '100%', maxWidth: '100%' }}>
        
        {/* Sidebar Navigation */}
        <Sidebar
          currentRoute={currentRoute}
          onNavigate={navigateTo}
          isMobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Dynamic Page Content */}
        <main className="page-container">
          {isUnauthorized ? (
            <AccessDenied onNavigate={navigateTo} />
          ) : currentRoute === 'dashboard' ? (
            <OwnerDashboard onNavigate={navigateTo} />
          ) : currentRoute === 'machine-overview' ? (
            <MachineOverviewPage onSelectMachine={() => navigateTo('machine-details')} />
          ) : currentRoute === 'machine-details' ? (
            <MachineDetailsPage onBack={() => navigateTo('machine-overview')} onNavigateToMaintenance={() => navigateTo('maintenance')} />
          ) : currentRoute === 'maintenance' ? (
            <MaintenancePage />
          ) : currentRoute === 'worker-details' ? (
            <WorkerDetailsPage />
          ) : currentRoute === 'settings' ? (
            <SettingsPage />
          ) : (
            <OwnerDashboard onNavigate={navigateTo} />
          )}
        </main>
      </div>

      {/* Global Notification Drawer */}
      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        onSelectAlert={(evt) => {
          setActiveModalEvent(evt);
          setNotificationsOpen(false);
        }}
        onNavigate={navigateTo}
      />

      {/* Emergency Safety Alert Modal */}
      {activeModalEvent && (
        <SafetyAlertModal
          event={activeModalEvent}
          onClose={() => setActiveModalEvent(null)}
          onAcknowledge={() => setActiveModalEvent(null)}
          onResolve={() => setActiveModalEvent(null)}
        />
      )}
    </div>
  );
}

