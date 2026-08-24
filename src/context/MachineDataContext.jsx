import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initialMachines } from '../data/initialMachines';
import { initialWorkers, initialSafetyEvents } from '../data/initialWorkers';
import { initialMaintenance } from '../data/initialMaintenance';

const MachineDataContext = createContext();

export const MachineDataProvider = ({ children }) => {
  const [machines, setMachines] = useState(initialMachines);
  const [selectedMachineId, setSelectedMachineId] = useState('CNC-01');
  const [workers, setWorkers] = useState(initialWorkers);
  const [safetyEvents, setSafetyEvents] = useState(initialSafetyEvents);
  const [maintenanceTickets, setMaintenanceTickets] = useState(initialMaintenance);
  const [activeSafetyModalEvent, setActiveSafetyModalEvent] = useState(null);
  const [timeRange, setTimeRange] = useState('24h'); // '1h', '6h', '24h', '7d'

  // Selected Machine object
  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  // Periodic Telemetry Simulator (Adds realistic micro-fluctuations)
  useEffect(() => {
    const interval = setInterval(() => {
      setMachines(prevMachines =>
        prevMachines.map(machine => {
          const isWarningOrCritical = machine.status === 'Warning' || machine.status === 'Critical';
          const jitter = (Math.random() - 0.5) * 0.4;
          const tempJitter = (Math.random() - 0.48) * (isWarningOrCritical ? 0.6 : 0.2);
          const vibJitter = (Math.random() - 0.48) * (isWarningOrCritical ? 0.08 : 0.02);

          const newTemp = +(machine.sensors.temperature.value + tempJitter).toFixed(1);
          const newVib = +(Math.max(0.4, machine.sensors.vibration.value + vibJitter)).toFixed(2);
          const newCurrent = +(machine.sensors.current.value + (Math.random() - 0.5) * 0.3).toFixed(1);

          return {
            ...machine,
            sensors: {
              ...machine.sensors,
              temperature: {
                ...machine.sensors.temperature,
                value: newTemp,
                trend: tempJitter > 0.1 ? 'up' : tempJitter < -0.1 ? 'down' : 'steady'
              },
              vibration: {
                ...machine.sensors.vibration,
                value: newVib,
                trend: vibJitter > 0.02 ? 'up' : vibJitter < -0.02 ? 'down' : 'steady'
              },
              current: {
                ...machine.sensors.current,
                value: newCurrent
              }
            }
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Advance Maintenance Ticket State Machine
  const advanceMaintenanceStatus = useCallback((ticketId) => {
    const statusFlow = ['Detected', 'Inspection Required', 'Assigned', 'Under Repair', 'Testing', 'Completed'];

    setMaintenanceTickets(prevTickets =>
      prevTickets.map(ticket => {
        if (ticket.id !== ticketId) return ticket;

        const currentIndex = statusFlow.indexOf(ticket.status);
        const nextStatus = currentIndex < statusFlow.length - 1 ? statusFlow[currentIndex + 1] : ticket.status;

        const newHistory = [
          ...ticket.history,
          {
            step: nextStatus,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            user: 'Current User',
            note: `Workflow advanced to ${nextStatus}`
          }
        ];

        // If completed, update machine status to Healthy
        if (nextStatus === 'Completed') {
          setMachines(prevM =>
            prevM.map(m =>
              m.id === ticket.machineId
                ? {
                    ...m,
                    status: 'Running',
                    healthScore: Math.min(95, m.healthScore + 28),
                    riskLevel: 'Low',
                    remainingSafeTime: '30+ Days (AI Verified)'
                  }
                : m
            )
          );
        }

        return {
          ...ticket,
          status: nextStatus,
          history: newHistory
        };
      })
    );
  }, []);

  // Assign Ticket Engineer
  const assignTicketEngineer = useCallback((ticketId, engineerName = 'Karthik Pandian (Lead Engineer)') => {
    setMaintenanceTickets(prev =>
      prev.map(t => (t.id === ticketId ? { ...t, assignedEngineer: engineerName, status: 'Assigned' } : t))
    );
  }, []);

  // Safety Alerts Acknowledge / Resolve
  const acknowledgeSafetyAlert = useCallback((eventId) => {
    setSafetyEvents(prev =>
      prev.map(evt => (evt.id === eventId ? { ...evt, status: 'Acknowledged' } : evt))
    );
  }, []);

  const resolveSafetyAlert = useCallback((eventId) => {
    setSafetyEvents(prev =>
      prev.map(evt => (evt.id === eventId ? { ...evt, status: 'Resolved' } : evt))
    );
    if (activeSafetyModalEvent?.id === eventId) {
      setActiveSafetyModalEvent(null);
    }
  }, [activeSafetyModalEvent]);

  // Aggregate Stats
  const totalMachinesCount = machines.length;
  const healthyCount = machines.filter(m => m.status === 'Running' && m.healthScore >= 75).length;
  const warningCount = machines.filter(m => m.status === 'Warning' || (m.healthScore < 75 && m.healthScore >= 50)).length;
  const criticalCount = machines.filter(m => m.status === 'Critical' || m.healthScore < 50).length;
  const workersPresentCount = workers.filter(w => w.status === 'Working' || w.status === 'Caution' || w.status === 'Danger').length;
  const activeAlertsCount = safetyEvents.filter(s => s.status === 'Active').length + warningCount + (criticalCount * 2);

  return (
    <MachineDataContext.Provider value={{
      machines,
      selectedMachineId,
      setSelectedMachineId,
      selectedMachine,
      workers,
      safetyEvents,
      maintenanceTickets,
      activeSafetyModalEvent,
      setActiveSafetyModalEvent,
      timeRange,
      setTimeRange,
      advanceMaintenanceStatus,
      assignTicketEngineer,
      acknowledgeSafetyAlert,
      resolveSafetyAlert,
      stats: {
        totalMachines: totalMachinesCount,
        healthy: healthyCount,
        warning: warningCount,
        critical: criticalCount,
        workersPresent: workersPresentCount,
        activeAlerts: activeAlertsCount,
        plantHealthScore: Math.round(machines.reduce((acc, m) => acc + m.healthScore, 0) / totalMachinesCount),
        ppeComplianceRate: 94.2
      }
    }}>
      {children}
    </MachineDataContext.Provider>
  );
};

export const useMachineData = () => useContext(MachineDataContext);
