export const initialMaintenance = [
  {
    id: "MNT-2026-081",
    machineId: "PMP-03",
    machineName: "Centrifugal Slurry Pump 03",
    issue: "Critical Mechanical Seal Rupture & Thrust Bearing Breakdown",
    category: "Emergency Overhaul",
    severity: "Critical",
    status: "Inspection Required",
    qualification: "Requires Certified Mechanical Engineer (Level 3)",
    canOperatorHandle: false,
    operatorSafetyNotice: "STRICT PROHIBITION: High risk of acidic slurry spray. Do NOT open casing without dual isolation valves locked and tagged.",
    lotoRequired: true,
    estimatedRepairTime: "6.0 Hours",
    requiredSpareParts: [
      "Mechanical Seal Cartridge (Burgmann Cartex-DN50)",
      "SKF 7312 BECBM Angular Contact Bearing Set (x2)",
      "EPDM Casing O-Ring Kit #94",
      "Food-grade Synthetic Gear Oil 5L"
    ],
    assignedEngineer: "Karthik Pandian (Lead Engineer)",
    assignedTechnicianId: "W-108",
    createdAt: "2026-08-19 07:15 AM",
    scheduledFor: "2026-08-19 09:30 AM",
    priority: 1,
    notes: "Telemetry triggered critical alarm. Vibrations exceeded 7.4 mm/s RMS. Bypass slurry flow line active.",
    history: [
      { step: "Detected", timestamp: "08:15 AM", user: "AI Sentinel Automated Sentry", note: "Acoustic sensor FFT and thermal gradient crossed critical threshold." },
      { step: "Inspection Required", timestamp: "08:20 AM", user: "Murugan D (Operator)", note: "Visual confirmation of seal face droplet seepage." }
    ]
  },
  {
    id: "MNT-2026-082",
    machineId: "CNC-01",
    machineName: "5-Axis CNC Milling Center 01",
    issue: "Main Spindle Bearing Preload Loss & Thermal Drift",
    category: "Preventative Overhaul",
    severity: "Warning",
    status: "Assigned",
    qualification: "Precision Machine Tool Engineer Required",
    canOperatorHandle: false,
    operatorSafetyNotice: "Spindle must come to complete stop (Zero RPM). Switch main isolator to OFF before mounting dial gauge.",
    lotoRequired: true,
    estimatedRepairTime: "4.5 Hours",
    requiredSpareParts: [
      "Ceramic Hybrid Spindle Bearings (NSK 7014C P4)",
      "Kluber Isoflex NBU 15 High-Speed Grease (50g)",
      "Spindle Belleville Spring Washers (Pack of 12)"
    ],
    assignedEngineer: "Karthik Pandian (Lead Engineer)",
    assignedTechnicianId: "W-108",
    createdAt: "2026-08-18 04:30 PM",
    scheduledFor: "2026-08-19 02:00 PM",
    priority: 2,
    notes: "Work order raised following vibration climb to 4.85 mm/s. Safe operating window is ~3.5 days.",
    history: [
      { step: "Detected", timestamp: "Yesterday 04:30 PM", user: "AI Sentinel Predictive Core", note: "Early stage bearing spalling signature isolated." },
      { step: "Inspection Required", timestamp: "Yesterday 05:00 PM", user: "Rajesh Kumar (Operator)", note: "Operator logged slight surface chatter on finished blisk parts." },
      { step: "Assigned", timestamp: "Today 07:45 AM", user: "Plant Maintenance Supervisor", note: "Scheduled for today after Batch #88 finishes roughing." }
    ]
  },
  {
    id: "MNT-2026-083",
    machineId: "FAN-08",
    machineName: "Cooling Tower Exhaust Fan 08",
    issue: "Impeller Blade Dynamic Imbalance & V-Belt Slack",
    category: "Routine Adjustment",
    severity: "Warning",
    status: "Detected",
    qualification: "Mechanical Maintenance Tech",
    canOperatorHandle: false,
    operatorSafetyNotice: "Working at height platform. Harness and 100% tie-off mandatory. Lock out fan motor circuit breaker.",
    lotoRequired: true,
    estimatedRepairTime: "2.5 Hours",
    requiredSpareParts: [
      "Gates Hi-Power II B-Section V-Belt Set (Matched 3-pack)",
      "Stainless Steel Dynamic Balancing Weights",
      "Pillow Block Grease Cartridge"
    ],
    assignedEngineer: "Unassigned",
    assignedTechnicianId: null,
    createdAt: "2026-08-19 06:40 AM",
    scheduledFor: "2026-08-20 10:00 AM",
    priority: 3,
    notes: "1X rotational frequency vibration at 4.45 mm/s. High evaporative scale buildup on FRP blade tips.",
    history: [
      { step: "Detected", timestamp: "Today 06:40 AM", user: "AI Sentinel Automated Sentry", note: "1X vibration harmonic spike identified on Roof Platform." }
    ]
  },
  {
    id: "MNT-2026-084",
    machineId: "CNV-10",
    machineName: "Main Assembly Conveyor Belt 10",
    issue: "Conveyor Tail Pulley Bearing Lubrication Deficit",
    category: "Operator Daily Maintenance",
    severity: "Warning",
    status: "Under Repair",
    qualification: "Can Operator Handle? YES (Qualified Machine Operator)",
    canOperatorHandle: true,
    operatorSafetyNotice: "Conveyor MUST be stopped using local E-Stop. Do NOT grease moving bearings.",
    lotoRequired: false,
    estimatedRepairTime: "0.5 Hours",
    requiredSpareParts: [
      "NLGI Grade 2 Lithium Grease Tube (40g)",
      "Clean Lint-free Shop Rags"
    ],
    assignedEngineer: "Ravi Teja (Line Operator)",
    assignedTechnicianId: "W-104",
    createdAt: "2026-08-19 08:00 AM",
    scheduledFor: "2026-08-19 08:30 AM",
    priority: 4,
    notes: "Simple manual greasing action. Operator notified via mobile terminal.",
    history: [
      { step: "Detected", timestamp: "Today 08:00 AM", user: "AI Sentinel Automated Sentry", note: "Thermal rise in tail pulley bearing detected." },
      { step: "Inspection Required", timestamp: "Today 08:10 AM", user: "Ravi Teja (Operator)", note: "Confirmed grease fitting dry." },
      { step: "Assigned", timestamp: "Today 08:15 AM", user: "Shift Supervisor", note: "Self-assigned to line operator." },
      { step: "Under Repair", timestamp: "Today 08:25 AM", user: "Ravi Teja", note: "Purging old grease and pumping fresh lubricant." }
    ]
  },
  {
    id: "MNT-2026-085",
    machineId: "MTR-02",
    machineName: "Heavy Induction Motor 02",
    issue: "Motor Cowl Air Vent Dust Cleaning",
    category: "Operator Daily Maintenance",
    severity: "Healthy",
    status: "Completed",
    qualification: "Operator Friendly (Cleaning)",
    canOperatorHandle: true,
    operatorSafetyNotice: "Wear safety goggles when using compressed air blow gun (max 2 bar).",
    lotoRequired: false,
    estimatedRepairTime: "0.5 Hours",
    requiredSpareParts: ["None - Compressed Air & Brush"],
    assignedEngineer: "Venkatesh S (Operator)",
    assignedTechnicianId: "W-102",
    createdAt: "2026-08-18 11:00 AM",
    scheduledFor: "2026-08-18 11:30 AM",
    priority: 5,
    notes: "Preventative cleaning cleared airflow obstruction. Motor temperature dropped from 69°C to nominal 61°C.",
    history: [
      { step: "Detected", timestamp: "Yesterday 11:00 AM", user: "AI Sentinel", note: "Temperature differential advisory." },
      { step: "Inspection Required", timestamp: "Yesterday 11:15 AM", user: "Venkatesh S", note: "Dust layer observed on cowl." },
      { step: "Assigned", timestamp: "Yesterday 11:20 AM", user: "Shift Supervisor", note: "Assigned to shift operator." },
      { step: "Under Repair", timestamp: "Yesterday 11:30 AM", user: "Venkatesh S", note: "Vacuuming and blowing dust clear." },
      { step: "Testing", timestamp: "Yesterday 11:45 AM", user: "AI Sentinel Telemetry", note: "Temperature trend stabilized." },
      { step: "Completed", timestamp: "Yesterday 12:00 PM", user: "Supervisor Signoff", note: "Maintenance successfully completed." }
    ]
  }
];
