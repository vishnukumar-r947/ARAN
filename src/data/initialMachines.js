export const initialMachines = [
  {
    id: "CNC-01",
    name: "5-Axis CNC Milling Center 01",
    shortName: "CNC Milling 01",
    type: "CNC Milling Machine",
    category: "Machining",
    location: "Bay A - Precision Tooling",
    currentOperation: "High-Tolerance Aluminum Blisk Milling",
    status: "Warning",
    healthScore: 68,
    riskLevel: "High",
    operatingHours: 4280,
    dailyRuntime: "18.4 hrs/day",
    lastMaintenance: "2026-07-28",
    nextMaintenance: "2026-08-22",
    remainingSafeTime: "3.5 Days (AI Estimated)",
    estimatedRepairDuration: "4–6 Hours",
    assignedOperator: "Rajesh Kumar (OP-401)",
    model3dType: "cnc",
    sensors: {
      temperature: { value: 68.4, unit: "°C", baseline: 42.0, threshold: 72.0, trend: "up", status: "warning" },
      vibration: { value: 4.85, unit: "mm/s RMS", baseline: 1.8, threshold: 4.5, trend: "up", status: "critical" },
      current: { value: 28.6, unit: "A", baseline: 24.0, threshold: 32.0, trend: "up", status: "warning" },
      voltage: { value: 412, unit: "V", baseline: 415, threshold: 380, trend: "steady", status: "healthy" },
      sound: { value: 89.2, unit: "dB", baseline: 74.0, threshold: 85.0, trend: "up", status: "warning" }
    },
    components: [
      { id: "comp-bearing", name: "Main Spindle Bearing", status: "Warning", health: 54, temp: "68.4°C", vib: "4.85 mm/s", notes: "Outer raceway spalling and micro-pitting detected via FFT acoustic frequency spectrum." },
      { id: "comp-motor", name: "Drive Spindle Motor", status: "Healthy", health: 88, temp: "49.1°C", vib: "1.4 mm/s", notes: "Stator windings insulation resistance within nominal class F specs." },
      { id: "comp-fan", name: "Cooling & Lubrication Fan", status: "Healthy", health: 92, temp: "38.2°C", vib: "0.9 mm/s", notes: "Coolant flow rate 18.5 L/min; oil filter differential pressure normal." },
      { id: "comp-shaft", name: "Drive Shaft & Ball Screw", status: "Healthy", health: 84, temp: "44.0°C", vib: "1.2 mm/s", notes: "Backlash test within 0.004 mm tolerance." },
      { id: "comp-gearbox", name: "Reduction Gearbox", status: "Healthy", health: 80, temp: "46.5°C", vib: "1.6 mm/s", notes: "Gear tooth mesh resonance normal." },
      { id: "comp-electrical", name: "Inverter & Power Electronics", status: "Warning", health: 65, temp: "55.0°C", vib: "0.2 mm/s", notes: "3rd harmonic current distortion 6.4% due to bearing load oscillation." }
    ],
    detectedIssues: [
      {
        id: "ISS-01-A",
        severity: "Critical",
        title: "Spindle Bearing Raceway Wear & Degradation",
        problem: "Possible Spindle Bearing Wear & Thermal Drift",
        reason: "Vibration FFT harmonics at 142 Hz (BPFO) coupled with +26.4°C temperature spike above baseline.",
        recommendedAction: "Perform vibration acoustic inspection and replenish ISO VG 68 spindle lubricant. Schedule bearing replacement during next changeover.",
        requiresTechnician: true,
        canOperatorHandle: false,
        estimatedFixHours: "4.5 hrs"
      },
      {
        id: "ISS-01-B",
        severity: "Warning",
        title: "High Spindle Drive Current Draw",
        problem: "Mechanical Friction Drag in Tool Head",
        reason: "Current draw elevated to 28.6A (+19% above nominal) caused by mechanical resistance in the worn bearing.",
        recommendedAction: "Reduce cutting feed rate by 15% until scheduled maintenance to prevent catastrophic stator lockup.",
        requiresTechnician: true,
        canOperatorHandle: false,
        estimatedFixHours: "2.0 hrs"
      }
    ],
    aiInsight: {
      prediction: "High Probability of Spindle Bearing Seizure within 84 Operating Hours",
      riskPercentage: 87,
      confidenceScore: 91.4,
      reasons: [
        "Vibration trend acceleration over the past 72 hours (+140% slope)",
        "Spindle housing temperature continuously exceeding 65°C safe zone",
        "Harmonic current draw fluctuations correlating with spindle RPM"
      ],
      preventionProtocol: "Execute controlled spindle deceleration, inspect bearing lubrication cage, replace ceramic hybrid bearing set, and verify spindle runout."
    }
  },
  {
    id: "MTR-02",
    name: "Heavy Induction Motor 02",
    shortName: "Main Conveyor Motor",
    type: "Three-Phase Induction Motor",
    category: "Power Drive",
    location: "Bay B - Material Handling",
    currentOperation: "Conveyor Belt Line 01 Main Drive",
    status: "Running",
    healthScore: 76,
    riskLevel: "Medium",
    operatingHours: 6120,
    dailyRuntime: "22.0 hrs/day",
    lastMaintenance: "2026-07-15",
    nextMaintenance: "2026-08-30",
    remainingSafeTime: "12 Days (AI Estimated)",
    estimatedRepairDuration: "2–3 Hours",
    assignedOperator: "Venkatesh S (OP-205)",
    model3dType: "motor",
    sensors: {
      temperature: { value: 61.2, unit: "°C", baseline: 52.0, threshold: 75.0, trend: "steady", status: "healthy" },
      vibration: { value: 2.85, unit: "mm/s RMS", baseline: 1.5, threshold: 3.5, trend: "steady", status: "healthy" },
      current: { value: 42.1, unit: "A", baseline: 38.0, threshold: 50.0, trend: "steady", status: "healthy" },
      voltage: { value: 414, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 78.4, unit: "dB", baseline: 75.0, threshold: 85.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "Drive End Bearing", status: "Healthy", health: 78, temp: "58°C", vib: "2.1 mm/s", notes: "Adequate grease film thickness." },
      { id: "comp-motor", name: "Stator Windings", status: "Healthy", health: 82, temp: "61.2°C", vib: "1.2 mm/s", notes: "Thermal insulation intact." },
      { id: "comp-fan", name: "External Cowl Cooling Fan", status: "Warning", health: 68, temp: "36°C", vib: "3.1 mm/s", notes: "Slight dust buildup on fan cowl shroud reducing air throughput." },
      { id: "comp-shaft", name: "Rotor Shaft & Keyway", status: "Healthy", health: 85, temp: "54°C", vib: "1.8 mm/s", notes: "Shaft alignment within 0.05 mm." },
      { id: "comp-gearbox", name: "Helical Reduction Box", status: "Healthy", health: 79, temp: "50°C", vib: "2.0 mm/s", notes: "Lubricant level optimum." },
      { id: "comp-electrical", name: "Motor Terminal Box", status: "Healthy", health: 90, temp: "42°C", vib: "0.4 mm/s", notes: "Terminal studs torqued to standard 18 Nm." }
    ],
    detectedIssues: [
      {
        id: "ISS-02-A",
        severity: "Medium",
        title: "Cooling Fan Airfoil Dust Accumulation",
        problem: "Minor Airflow Reduction across Motor Ribs",
        reason: "Ambient dust settled on rear cowl grid causing +8°C thermal differential.",
        recommendedAction: "Clean cooling fan shroud during scheduled shift break with low-pressure compressed air.",
        requiresTechnician: false,
        canOperatorHandle: true,
        estimatedFixHours: "0.5 hrs"
      }
    ],
    aiInsight: {
      prediction: "Stable Performance with Preventative Cleaning Advisory",
      riskPercentage: 28,
      confidenceScore: 94.2,
      reasons: [
        "Telemetry stable across all 3 phases",
        "Vibration within ISO 10816-3 Class II zone B",
        "Thermal rise stabilized under continuous conveyor load"
      ],
      preventionProtocol: "Schedule routine cowl vacuuming and grease replenishment at 6500 hours."
    }
  },
  {
    id: "PMP-03",
    name: "Centrifugal Slurry Pump 03",
    shortName: "Slurry Pump 03",
    type: "Centrifugal Slurry Pump",
    category: "Fluid Dynamics",
    location: "Bay C - Chemical & Slurry",
    currentOperation: "Acidic Wash Fluid Recirculation",
    status: "Critical",
    healthScore: 38,
    riskLevel: "Critical",
    operatingHours: 8400,
    dailyRuntime: "24.0 hrs/day",
    lastMaintenance: "2026-06-10",
    nextMaintenance: "2026-08-20",
    remainingSafeTime: "18 Hours (AI Estimated)",
    estimatedRepairDuration: "5–8 Hours",
    assignedOperator: "Murugan D (OP-108)",
    model3dType: "pump",
    sensors: {
      temperature: { value: 78.9, unit: "°C", baseline: 45.0, threshold: 70.0, trend: "up", status: "critical" },
      vibration: { value: 7.42, unit: "mm/s RMS", baseline: 2.0, threshold: 5.0, trend: "up", status: "critical" },
      current: { value: 52.4, unit: "A", baseline: 36.0, threshold: 45.0, trend: "up", status: "critical" },
      voltage: { value: 408, unit: "V", baseline: 415, threshold: 380, trend: "down", status: "warning" },
      sound: { value: 96.5, unit: "dB", baseline: 76.0, threshold: 85.0, trend: "up", status: "critical" }
    },
    components: [
      { id: "comp-bearing", name: "Thrust Bearing Assembly", status: "Critical", health: 32, temp: "78.9°C", vib: "7.42 mm/s", notes: "Extreme axial vibration indicating cage breakdown and impending seizure." },
      { id: "comp-motor", name: "Drive Electric Motor", status: "Warning", health: 62, temp: "68.0°C", vib: "4.2 mm/s", notes: "Overheated due to pump impeller drag." },
      { id: "comp-fan", name: "Mechanical Seal Flush Cooler", status: "Critical", health: 28, temp: "72.5°C", vib: "5.1 mm/s", notes: "Seal flush line clogged; high risk of toxic slurry leakage." },
      { id: "comp-shaft", name: "Pump Impeller Shaft", status: "Warning", health: 48, temp: "65.0°C", vib: "6.0 mm/s", notes: "Impeller cavitation pitting and hydraulic imbalance." },
      { id: "comp-gearbox", name: "Direct Flexible Coupling", status: "Warning", health: 50, temp: "58.0°C", vib: "5.5 mm/s", notes: "Elastomer element worn due to shaft misalignment." },
      { id: "comp-electrical", name: "Control Panel & VFD", status: "Healthy", health: 82, temp: "42.0°C", vib: "0.2 mm/s", notes: "VFD overcurrent trip thresholds active." }
    ],
    detectedIssues: [
      {
        id: "ISS-03-A",
        severity: "Critical",
        title: "Impeller Cavitation & Mechanical Seal Failure",
        problem: "Imminent Mechanical Seal Rupture & Toxic Fluid Ejection",
        reason: "Severe acoustic cavitation peaks (>96 dB) and 7.42 mm/s vibration indicating suction starvation and seal face overheating.",
        recommendedAction: "IMMEDIATE ACTION: Safely lock out pump, switch process to Standby Pump 03-B, flush suction line, and replace mechanical seal cartridge.",
        requiresTechnician: true,
        canOperatorHandle: false,
        estimatedFixHours: "6.0 hrs"
      },
      {
        id: "ISS-03-B",
        severity: "Critical",
        title: "Thrust Bearing Thermal Runaway",
        problem: "Axial Thrust Bearing Imminent Seizure",
        reason: "Bearing temperature 78.9°C with high metal-to-metal contact signature.",
        recommendedAction: "Replace thrust bearing set (SKF 7312 BECBM) and inspect pump shaft for runout.",
        requiresTechnician: true,
        canOperatorHandle: false,
        estimatedFixHours: "4.0 hrs"
      }
    ],
    aiInsight: {
      prediction: "CRITICAL ALERT: Hydraulic Breakdown / Seal Leakage within 18–24 Hours",
      riskPercentage: 96,
      confidenceScore: 97.8,
      reasons: [
        "Vibration crossed ISO 10816 Zone D (Unacceptable / Damage Imminent)",
        "Mechanical seal temperature exceeded elastomer rating (75°C max)",
        "Motor current draw spiked +45% above full-load rating"
      ],
      preventionProtocol: "Initiate emergency maintenance shutdown, engage isolation valves, purge toxic line, and dispatch certified mechanical overhaul team."
    }
  },
  {
    id: "CMP-04",
    name: "Rotary Screw Compressor 04",
    shortName: "Air Compressor 04",
    type: "Rotary Screw Compressor",
    category: "Pneumatics",
    location: "Utility Room 02",
    currentOperation: "Plant-wide 7.5 Bar Compressed Air Delivery",
    status: "Running",
    healthScore: 94,
    riskLevel: "Low",
    operatingHours: 3200,
    dailyRuntime: "24.0 hrs/day",
    lastMaintenance: "2026-08-05",
    nextMaintenance: "2026-09-15",
    remainingSafeTime: "45+ Days (AI Estimated)",
    estimatedRepairDuration: "1–2 Hours",
    assignedOperator: "Anand R (OP-302)",
    model3dType: "compressor",
    sensors: {
      temperature: { value: 48.2, unit: "°C", baseline: 46.0, threshold: 85.0, trend: "steady", status: "healthy" },
      vibration: { value: 1.15, unit: "mm/s RMS", baseline: 1.0, threshold: 3.5, trend: "steady", status: "healthy" },
      current: { value: 31.2, unit: "A", baseline: 30.0, threshold: 45.0, trend: "steady", status: "healthy" },
      voltage: { value: 415, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 71.0, unit: "dB", baseline: 70.0, threshold: 82.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "Rotor Thrust Bearings", status: "Healthy", health: 96, temp: "48°C", vib: "1.0 mm/s", notes: "Air-end clearances nominal." },
      { id: "comp-motor", name: "Main Drive Motor (30kW)", status: "Healthy", health: 95, temp: "50°C", vib: "0.9 mm/s", notes: "High efficiency IE4 motor operating smoothly." },
      { id: "comp-fan", name: "Oil Cooler Radiator Fan", status: "Healthy", health: 93, temp: "35°C", vib: "0.8 mm/s", notes: "Thermal rejection optimal." },
      { id: "comp-shaft", name: "Male/Female Screw Rotors", status: "Healthy", health: 97, temp: "46°C", vib: "1.1 mm/s", notes: "Compression stage delta P 7.45 bar." },
      { id: "comp-gearbox", name: "Direct Drive Coupling", status: "Healthy", health: 95, temp: "40°C", vib: "0.6 mm/s", notes: "Zero backlash." },
      { id: "comp-electrical", name: "Microprocessor Controller", status: "Healthy", health: 98, temp: "32°C", vib: "0.1 mm/s", notes: "System pressure setpoint stable." }
    ],
    detectedIssues: [],
    aiInsight: {
      prediction: "Optimal Health - All Subsystems Operating at Peak Efficiency",
      riskPercentage: 6,
      confidenceScore: 98.5,
      reasons: [
        "Oil separator differential pressure below 0.2 bar",
        "Discharge temperature well below 95°C safety trip",
        "Vibration baseline consistent over 90 days"
      ],
      preventionProtocol: "Maintain scheduled air filter and synthetic lubricant inspection at 4000 operating hours."
    }
  },
  {
    id: "PRS-05",
    name: "Hydraulic Stamping Press 05",
    shortName: "Hydraulic Press 05",
    type: "200-Ton Hydraulic Stamping Press",
    category: "Forming",
    location: "Bay D - Press & Stamping",
    currentOperation: "Sheet Metal Bracket Deep Drawing",
    status: "Warning",
    healthScore: 62,
    riskLevel: "Medium",
    operatingHours: 5800,
    dailyRuntime: "16.0 hrs/day",
    lastMaintenance: "2026-07-10",
    nextMaintenance: "2026-08-25",
    remainingSafeTime: "6 Days (AI Estimated)",
    estimatedRepairDuration: "3–4 Hours",
    assignedOperator: "Karthik P (OP-504)",
    model3dType: "press",
    sensors: {
      temperature: { value: 64.8, unit: "°C", baseline: 42.0, threshold: 68.0, trend: "up", status: "warning" },
      vibration: { value: 3.92, unit: "mm/s RMS", baseline: 2.1, threshold: 4.5, trend: "up", status: "warning" },
      current: { value: 64.0, unit: "A", baseline: 52.0, threshold: 75.0, trend: "up", status: "warning" },
      voltage: { value: 410, unit: "V", baseline: 415, threshold: 385, trend: "steady", status: "healthy" },
      sound: { value: 87.5, unit: "dB", baseline: 78.0, threshold: 90.0, trend: "up", status: "warning" }
    },
    components: [
      { id: "comp-bearing", name: "Main Ram Guide Bushings", status: "Warning", health: 58, temp: "62°C", vib: "3.5 mm/s", notes: "Guide column scuffing detected." },
      { id: "comp-motor", name: "Hydraulic Pump Motor (45kW)", status: "Warning", health: 64, temp: "64.8°C", vib: "3.9 mm/s", notes: "Pressure relief valve valve chatter." },
      { id: "comp-fan", name: "Hydraulic Oil Chiller Fan", status: "Healthy", health: 78, temp: "42°C", vib: "1.4 mm/s", notes: "Heat exchanger operating." },
      { id: "comp-shaft", name: "Main Hydraulic Ram Cylinder", status: "Warning", health: 60, temp: "58°C", vib: "2.8 mm/s", notes: "Piston seal micro-bypass under 180 bar load." },
      { id: "comp-gearbox", name: "Hydraulic Manifold Block", status: "Healthy", health: 80, temp: "48°C", vib: "1.0 mm/s", notes: "Proportional valves responsive." },
      { id: "comp-electrical", name: "Safety Light Curtain & PLC", status: "Healthy", health: 95, temp: "30°C", vib: "0.1 mm/s", notes: "Safety dual-channel interlocks 100% verified." }
    ],
    detectedIssues: [
      {
        id: "ISS-05-A",
        severity: "Warning",
        title: "Hydraulic Fluid Thermal Degradation & Valve Chatter",
        problem: "Hydraulic Overheating & Proportional Pressure Oscillation",
        reason: "Oil viscosity reduced at 64.8°C leading to internal pump leakage and relief valve instability.",
        recommendedAction: "Check oil cooler radiator fins for lint obstruction, test oil sample for particle count (ISO 4406), and top up ISO 46 anti-wear fluid.",
        requiresTechnician: true,
        canOperatorHandle: false,
        estimatedFixHours: "3.0 hrs"
      }
    ],
    aiInsight: {
      prediction: "Proportional Pressure Instability - Degradation within 6–8 Days",
      riskPercentage: 58,
      confidenceScore: 89.1,
      reasons: [
        "Hydraulic reservoir temperature exceeding recommended continuous threshold",
        "Cycle tonnage variance increased from ±1.2% to ±4.8%",
        "Main cylinder return stroke time delayed by 380 ms"
      ],
      preventionProtocol: "Clean hydraulic heat exchanger, replace return line 10-micron filter element, and recalibrate proportional relief valve."
    }
  },
  {
    id: "ROB-06",
    name: "6-Axis Industrial Robotic Arm 06",
    shortName: "Robotic Arm 06",
    type: "6-Axis Articulated Robot",
    category: "Automation",
    location: "Bay E - Automated Welding Cell",
    currentOperation: "MIG Welding of Chassis Sub-assemblies",
    status: "Running",
    healthScore: 91,
    riskLevel: "Low",
    operatingHours: 4100,
    dailyRuntime: "20.0 hrs/day",
    lastMaintenance: "2026-08-01",
    nextMaintenance: "2026-09-01",
    remainingSafeTime: "30+ Days (AI Estimated)",
    estimatedRepairDuration: "1–2 Hours",
    assignedOperator: "Pooja Sharma (OP-601)",
    model3dType: "robot",
    sensors: {
      temperature: { value: 41.5, unit: "°C", baseline: 38.0, threshold: 65.0, trend: "steady", status: "healthy" },
      vibration: { value: 1.05, unit: "mm/s RMS", baseline: 0.8, threshold: 2.8, trend: "steady", status: "healthy" },
      current: { value: 16.8, unit: "A", baseline: 15.0, threshold: 25.0, trend: "steady", status: "healthy" },
      voltage: { value: 415, unit: "V", baseline: 415, threshold: 395, trend: "steady", status: "healthy" },
      sound: { value: 68.2, unit: "dB", baseline: 66.0, threshold: 80.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "Axis J1-J3 Harmonic Bearings", status: "Healthy", health: 92, temp: "40°C", vib: "0.9 mm/s", notes: "Backlash and repeatability within ±0.03 mm." },
      { id: "comp-motor", name: "AC Synchronous Servomotors", status: "Healthy", health: 94, temp: "42°C", vib: "0.8 mm/s", notes: "Resolver signals clear." },
      { id: "comp-fan", name: "Controller Cabinet Air Conditioner", status: "Healthy", health: 90, temp: "28°C", vib: "0.4 mm/s", notes: "Internal cabinet temperature 26°C." },
      { id: "comp-shaft", name: "End-Effector Welding Torch", status: "Healthy", health: 88, temp: "45°C", vib: "1.1 mm/s", notes: "Nozzle spatter cleaner active." },
      { id: "comp-gearbox", name: "RV Reduction Gears (Axis 4-6)", status: "Healthy", health: 93, temp: "39°C", vib: "0.7 mm/s", notes: "Synthetic grease life 82%." },
      { id: "comp-electrical", name: "Teach Pendant & Safety Bus", status: "Healthy", health: 98, temp: "24°C", vib: "0.0 mm/s", notes: "Emergency stop safety circuit verified." }
    ],
    detectedIssues: [],
    aiInsight: {
      prediction: "High Precision Performance - Repeatability 99.8%",
      riskPercentage: 9,
      confidenceScore: 96.5,
      reasons: [
        "Servo torque curves identical to nominal baseline",
        "Zero joint backlash anomalies detected during trajectory analysis",
        "Weld seam laser tracking telemetry optimal"
      ],
      preventionProtocol: "Inspect cable dress pack for friction wear at Axis 3-4 articulation during monthly check."
    }
  },
  {
    id: "LTH-07",
    name: "Heavy Duty CNC Lathe 07",
    shortName: "CNC Lathe 07",
    type: "Horizontal Turning Center",
    category: "Machining",
    location: "Bay A - Precision Tooling",
    currentOperation: "Shaft OD Turning & Threading",
    status: "Running",
    healthScore: 88,
    riskLevel: "Low",
    operatingHours: 5100,
    dailyRuntime: "16.5 hrs/day",
    lastMaintenance: "2026-07-22",
    nextMaintenance: "2026-08-28",
    remainingSafeTime: "25+ Days (AI Estimated)",
    estimatedRepairDuration: "2–3 Hours",
    assignedOperator: "Dinesh Patel (OP-403)",
    model3dType: "cnc",
    sensors: {
      temperature: { value: 45.6, unit: "°C", baseline: 42.0, threshold: 65.0, trend: "steady", status: "healthy" },
      vibration: { value: 1.65, unit: "mm/s RMS", baseline: 1.4, threshold: 3.8, trend: "steady", status: "healthy" },
      current: { value: 22.4, unit: "A", baseline: 20.0, threshold: 30.0, trend: "steady", status: "healthy" },
      voltage: { value: 414, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 74.8, unit: "dB", baseline: 72.0, threshold: 84.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "Chuck Spindle Bearings", status: "Healthy", health: 89, temp: "44°C", vib: "1.4 mm/s", notes: "Runout 0.003 mm." },
      { id: "comp-motor", name: "Main Spindle Drive Motor", status: "Healthy", health: 87, temp: "47°C", vib: "1.5 mm/s", notes: "Torque delivery linear." },
      { id: "comp-fan", name: "Cabinet Heat Exchanger", status: "Healthy", health: 91, temp: "32°C", vib: "0.5 mm/s", notes: "Filters clean." },
      { id: "comp-shaft", name: "Z-Axis Ball Screw", status: "Healthy", health: 86, temp: "41°C", vib: "1.2 mm/s", notes: "Preload tension within specs." },
      { id: "comp-gearbox", name: "12-Station Tool Turret", status: "Healthy", health: 90, temp: "38°C", vib: "0.8 mm/s", notes: "Turret indexing time 0.28 sec." },
      { id: "comp-electrical", name: "CNC Controller Panel", status: "Healthy", health: 96, temp: "29°C", vib: "0.1 mm/s", notes: "Firmware version v4.2.1." }
    ],
    detectedIssues: [],
    aiInsight: {
      prediction: "Stable Precision Turning - Tool Wear Index 14%",
      riskPercentage: 12,
      confidenceScore: 95.0,
      reasons: [
        "Cutting force sensor readings within ISO tolerances",
        "Spindle dynamic balance verified under 3000 RPM test",
        "Coolant pH and concentration (8.5%) optimal"
      ],
      preventionProtocol: "Replace carbide turning insert index at 450 cutting cycles."
    }
  },
  {
    id: "FAN-08",
    name: "Cooling Tower Exhaust Fan 08",
    shortName: "Cooling Fan 08",
    type: "Axial Industrial Exhaust Fan",
    category: "HVAC / Utilities",
    location: "Roof Utility Platform",
    currentOperation: "Process Water Heat Dissipation",
    status: "Warning",
    healthScore: 59,
    riskLevel: "Medium",
    operatingHours: 7200,
    dailyRuntime: "24.0 hrs/day",
    lastMaintenance: "2026-07-05",
    nextMaintenance: "2026-08-21",
    remainingSafeTime: "4.5 Days (AI Estimated)",
    estimatedRepairDuration: "2–4 Hours",
    assignedOperator: "Subhash Yadav (OP-304)",
    model3dType: "motor",
    sensors: {
      temperature: { value: 58.4, unit: "°C", baseline: 38.0, threshold: 65.0, trend: "up", status: "warning" },
      vibration: { value: 4.45, unit: "mm/s RMS", baseline: 1.6, threshold: 4.2, trend: "up", status: "warning" },
      current: { value: 18.9, unit: "A", baseline: 14.0, threshold: 22.0, trend: "up", status: "warning" },
      voltage: { value: 412, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 88.0, unit: "dB", baseline: 76.0, threshold: 85.0, trend: "up", status: "warning" }
    },
    components: [
      { id: "comp-bearing", name: "Pillow Block Shaft Bearings", status: "Warning", health: 55, temp: "58.4°C", vib: "4.45 mm/s", notes: "1X rotational frequency unbalance due to mineral scale on blade 3." },
      { id: "comp-motor", name: "TEFC Direct Drive Motor", status: "Healthy", health: 74, temp: "52°C", vib: "2.1 mm/s", notes: "Current draw slightly elevated." },
      { id: "comp-fan", name: "FRP Aerofoil Impeller Blades", status: "Warning", health: 52, temp: "34°C", vib: "4.2 mm/s", notes: "Scale deposit imbalance 42 grams." },
      { id: "comp-shaft", name: "Extended Fan Drive Shaft", status: "Healthy", health: 78, temp: "42°C", vib: "2.0 mm/s", notes: "Coupling alignment nominal." },
      { id: "comp-gearbox", name: "Belt Pulley Transmission", status: "Warning", health: 62, temp: "48°C", vib: "3.2 mm/s", notes: "V-belt tension loosened by 12%." },
      { id: "comp-electrical", name: "Starter & Vibration Interlock", status: "Healthy", health: 88, temp: "32°C", vib: "0.2 mm/s", notes: "Vibration safety switch calibrated." }
    ],
    detectedIssues: [
      {
        id: "ISS-08-A",
        severity: "Warning",
        title: "Impeller Blade Dynamic Imbalance & V-Belt Slack",
        problem: "1X Unbalance Vibration & Pulley Slip",
        reason: "Evaporative mineral scaling accumulated unevenly on fan blades causing 4.45 mm/s unbalance vibration.",
        recommendedAction: "Lock out power, pressure-wash FRP blades, dynamic rebalance impeller, and retension drive V-belts.",
        requiresTechnician: true,
        canOperatorHandle: false,
        estimatedFixHours: "2.5 hrs"
      }
    ],
    aiInsight: {
      prediction: "Pillow Block Bearing Damage Risk within 5 Days if Unbalanced",
      riskPercentage: 62,
      confidenceScore: 92.8,
      reasons: [
        "Predominant 1X running speed vibration harmonic (24.8 Hz)",
        "Axial vibration 65% above baseline",
        "Drive belt slippage causing 4% fan RPM drop"
      ],
      preventionProtocol: "Perform on-site blade cleaning and laser pulley realignment."
    }
  },
  {
    id: "EXT-09",
    name: "Twin-Screw Plastic Extruder 09",
    shortName: "Extruder 09",
    type: "Co-rotating Twin Screw Extruder",
    category: "Polymers",
    location: "Bay C - Polymer Line",
    currentOperation: "HDPE Granule Compounding",
    status: "Running",
    healthScore: 84,
    riskLevel: "Low",
    operatingHours: 3900,
    dailyRuntime: "24.0 hrs/day",
    lastMaintenance: "2026-07-30",
    nextMaintenance: "2026-09-05",
    remainingSafeTime: "22+ Days (AI Estimated)",
    estimatedRepairDuration: "2–3 Hours",
    assignedOperator: "Naresh G (OP-104)",
    model3dType: "cnc",
    sensors: {
      temperature: { value: 182.4, unit: "°C (Melt)", baseline: 180.0, threshold: 210.0, trend: "steady", status: "healthy" },
      vibration: { value: 1.85, unit: "mm/s RMS", baseline: 1.5, threshold: 3.8, trend: "steady", status: "healthy" },
      current: { value: 78.5, unit: "A", baseline: 75.0, threshold: 100.0, trend: "steady", status: "healthy" },
      voltage: { value: 415, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 76.2, unit: "dB", baseline: 74.0, threshold: 85.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "High-Torque Thrust Box", status: "Healthy", health: 85, temp: "54°C", vib: "1.6 mm/s", notes: "Thrust pack oil cooled." },
      { id: "comp-motor", name: "DC Variable Speed Motor", status: "Healthy", health: 86, temp: "58°C", vib: "1.5 mm/s", notes: "Armature current ripple normal." },
      { id: "comp-fan", name: "Barrel Blower Blowers (Zones 1-6)", status: "Healthy", health: 88, temp: "36°C", vib: "0.8 mm/s", notes: "Zone temperature control ±1.5°C." },
      { id: "comp-shaft", name: "Twin Segmented Screws", status: "Healthy", health: 82, temp: "182°C", vib: "1.9 mm/s", notes: "Melt pressure 85 bar stable." },
      { id: "comp-gearbox", name: "Tandem Gearbox Transmission", status: "Healthy", health: 84, temp: "52°C", vib: "1.7 mm/s", notes: "EP-460 oil tested clean." },
      { id: "comp-electrical", name: "Heater Bands & Thermocouples", status: "Healthy", health: 92, temp: "35°C", vib: "0.1 mm/s", notes: "PID heater loops tuned." }
    ],
    detectedIssues: [],
    aiInsight: {
      prediction: "Stable Polymer Rheology and Screw Torque",
      riskPercentage: 16,
      confidenceScore: 93.4,
      reasons: [
        "Melt pressure stability variance < 2.1 bar",
        "Barrel temperature profiles tightly conforming to setpoints",
        "Torque load margin 22% below motor trip rating"
      ],
      preventionProtocol: "Inspect die face cutter knives during batch transition."
    }
  },
  {
    id: "CNV-10",
    name: "Main Assembly Conveyor Belt 10",
    shortName: "Assembly Conveyor 10",
    type: "Heavy Slat Conveyor",
    category: "Material Handling",
    location: "Bay B - Final Assembly",
    currentOperation: "Finished Product Packaging Line Feed",
    status: "Warning",
    healthScore: 71,
    riskLevel: "Medium",
    operatingHours: 6400,
    dailyRuntime: "18.0 hrs/day",
    lastMaintenance: "2026-07-18",
    nextMaintenance: "2026-08-24",
    remainingSafeTime: "7 Days (AI Estimated)",
    estimatedRepairDuration: "1–2 Hours",
    assignedOperator: "Ravi Teja (OP-208)",
    model3dType: "conveyor",
    sensors: {
      temperature: { value: 56.8, unit: "°C", baseline: 44.0, threshold: 68.0, trend: "up", status: "warning" },
      vibration: { value: 3.15, unit: "mm/s RMS", baseline: 1.8, threshold: 4.0, trend: "up", status: "warning" },
      current: { value: 24.2, unit: "A", baseline: 19.0, threshold: 30.0, trend: "up", status: "warning" },
      voltage: { value: 414, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 81.5, unit: "dB", baseline: 74.0, threshold: 85.0, trend: "up", status: "warning" }
    },
    components: [
      { id: "comp-bearing", name: "Tail Pulley Return Bearings", status: "Warning", health: 65, temp: "56.8°C", vib: "3.15 mm/s", notes: "Lack of grease in non-drive side bearing." },
      { id: "comp-motor", name: "Geared Helical Motor", status: "Healthy", health: 76, temp: "50°C", vib: "1.8 mm/s", notes: "Motor thermal capacity normal." },
      { id: "comp-fan", name: "Motor Cooling Shroud", status: "Healthy", health: 85, temp: "32°C", vib: "0.6 mm/s", notes: "Clean airflow." },
      { id: "comp-shaft", name: "Drive Sprocket Shaft", status: "Healthy", health: 78, temp: "46°C", vib: "1.9 mm/s", notes: "Sprocket teeth wear normal." },
      { id: "comp-gearbox", name: "Worm Reduction Unit", status: "Healthy", health: 74, temp: "54°C", vib: "2.1 mm/s", notes: "Oil level confirmed via sight glass." },
      { id: "comp-electrical", name: "Emergency Pull-Cord Switches", status: "Healthy", health: 98, temp: "22°C", vib: "0.0 mm/s", notes: "All 6 pull cord stations operational." }
    ],
    detectedIssues: [
      {
        id: "ISS-10-A",
        severity: "Warning",
        title: "Conveyor Tail Pulley Bearing Lubrication Deficit",
        problem: "Dry Friction in Tail Pulley Pillow Block",
        reason: "Grease purge channel blocked, leading to localized bearing heat (56.8°C).",
        recommendedAction: "Purge old grease, pump 40g NLGI Grade 2 lithium complex grease while slowly rotating pulley by hand.",
        requiresTechnician: false,
        canOperatorHandle: true,
        estimatedFixHours: "1.0 hrs"
      }
    ],
    aiInsight: {
      prediction: "Friction Drag Alert - Easily Resolvable by Operator Lubrication",
      riskPercentage: 35,
      confidenceScore: 94.0,
      reasons: [
        "Localized temperature rise confined exclusively to tail pulley bearing",
        "Conveyor motor power draw increased by 14% due to bearing drag",
        "Vibration spectrum shows high frequency grease cavitation hiss"
      ],
      preventionProtocol: "Perform manual greasing at shift change; recheck thermal camera reading after 30 minutes run."
    }
  },
  {
    id: "INJ-11",
    name: "Servo Injection Molding Machine 11",
    shortName: "Injection Molding 11",
    type: "Hydraulic-Servo Hybrid Molding Unit",
    category: "Polymers",
    location: "Bay C - Polymer Line",
    currentOperation: "Precision Enclosure Cover Molding",
    status: "Running",
    healthScore: 92,
    riskLevel: "Low",
    operatingHours: 2900,
    dailyRuntime: "22.0 hrs/day",
    lastMaintenance: "2026-08-08",
    nextMaintenance: "2026-09-20",
    remainingSafeTime: "40+ Days (AI Estimated)",
    estimatedRepairDuration: "1–2 Hours",
    assignedOperator: "Balaji V (OP-107)",
    model3dType: "cnc",
    sensors: {
      temperature: { value: 52.1, unit: "°C", baseline: 50.0, threshold: 72.0, trend: "steady", status: "healthy" },
      vibration: { value: 1.22, unit: "mm/s RMS", baseline: 1.1, threshold: 3.5, trend: "steady", status: "healthy" },
      current: { value: 34.6, unit: "A", baseline: 33.0, threshold: 55.0, trend: "steady", status: "healthy" },
      voltage: { value: 416, unit: "V", baseline: 415, threshold: 390, trend: "steady", status: "healthy" },
      sound: { value: 72.4, unit: "dB", baseline: 71.0, threshold: 82.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "Toggle Clamping Mechanism", status: "Healthy", health: 94, temp: "44°C", vib: "1.1 mm/s", notes: "Automatic grease lubrication cycle functioning." },
      { id: "comp-motor", name: "Servo Pump Drive Unit", status: "Healthy", health: 93, temp: "48°C", vib: "1.0 mm/s", notes: "Energy saving efficiency 92%." },
      { id: "comp-fan", name: "Hydraulic Oil Chiller", status: "Healthy", health: 91, temp: "34°C", vib: "0.7 mm/s", notes: "Cooling water temperature 24°C." },
      { id: "comp-shaft", name: "Plasticizing Injection Screw", status: "Healthy", health: 90, temp: "215°C (Barrel)", vib: "1.2 mm/s", notes: "Cushion repeatability ±0.1 mm." },
      { id: "comp-gearbox", name: "Hydraulic Injection Cylinder", status: "Healthy", health: 95, temp: "46°C", vib: "0.9 mm/s", notes: "Holding pressure profile stable." },
      { id: "comp-electrical", name: "B&R Touchscreen PLC System", status: "Healthy", health: 97, temp: "28°C", vib: "0.0 mm/s", notes: "Cycle time 18.4s constant." }
    ],
    detectedIssues: [],
    aiInsight: {
      prediction: "Stable High-Yield Production - Defect Rate < 0.05%",
      riskPercentage: 8,
      confidenceScore: 97.2,
      reasons: [
        "Clamp lockup tonnage holding within ±0.5 tons",
        "Injection peak pressure curve identical across 500 consecutive cycles",
        "Zero oil leakage or seal weepage recorded"
      ],
      preventionProtocol: "Execute standard mold tie-bar parallelism check at 50,000 shots."
    }
  },
  {
    id: "GEN-12",
    name: "Standby Diesel Generator 12 (500 kVA)",
    shortName: "Emergency Generator 12",
    type: "Diesel Power Generator",
    category: "Power Plant",
    location: "Power Substation Yard",
    currentOperation: "Standby Ready Mode (Weekly Auto-Exercise)",
    status: "Running",
    healthScore: 96,
    riskLevel: "Low",
    operatingHours: 640,
    dailyRuntime: "Standby (Auto-start 10s)",
    lastMaintenance: "2026-08-12",
    nextMaintenance: "2026-09-30",
    remainingSafeTime: "60+ Days (AI Estimated)",
    estimatedRepairDuration: "1 Hour",
    assignedOperator: "Govind Rao (OP-301)",
    model3dType: "motor",
    sensors: {
      temperature: { value: 38.5, unit: "°C (Block)", baseline: 36.0, threshold: 92.0, trend: "steady", status: "healthy" },
      vibration: { value: 0.85, unit: "mm/s RMS", baseline: 0.8, threshold: 4.5, trend: "steady", status: "healthy" },
      current: { value: 0.0, unit: "A (Standby)", baseline: 0.0, threshold: 700.0, trend: "steady", status: "healthy" },
      voltage: { value: 415, unit: "V", baseline: 415, threshold: 380, trend: "steady", status: "healthy" },
      sound: { value: 62.0, unit: "dB (Enclosure)", baseline: 60.0, threshold: 85.0, trend: "steady", status: "healthy" }
    },
    components: [
      { id: "comp-bearing", name: "Alternator Rotor Bearings", status: "Healthy", health: 97, temp: "36°C", vib: "0.7 mm/s", notes: "Bearing grease fresh." },
      { id: "comp-motor", name: "Cummins 6-Cylinder Diesel Engine", status: "Healthy", health: 96, temp: "38°C", vib: "0.8 mm/s", notes: "Cylinder compression tests 100%." },
      { id: "comp-fan", name: "Heavy Duty Radiator Blower", status: "Healthy", health: 95, temp: "30°C", vib: "0.6 mm/s", notes: "Coolant level full (50/50 glycol)." },
      { id: "comp-shaft", name: "Crankshaft & Flywheel Hub", status: "Healthy", health: 98, temp: "35°C", vib: "0.8 mm/s", notes: "Vibration damper verified." },
      { id: "comp-gearbox", name: "Direct Flex Coupling", status: "Healthy", health: 96, temp: "32°C", vib: "0.5 mm/s", notes: "Coupling disks aligned." },
      { id: "comp-electrical", name: "Auto-Mains Failure (AMF) Panel", status: "Healthy", health: 99, temp: "26°C", vib: "0.0 mm/s", notes: "Battery charger trickle voltage 27.4V DC." }
    ],
    detectedIssues: [],
    aiInsight: {
      prediction: "Emergency Power Reliability 99.9% - Ready for Instant Load Acceptance",
      riskPercentage: 4,
      confidenceScore: 99.1,
      reasons: [
        "Starting battery state of charge 100% (27.4V)",
        "Fuel water separator clear; fuel tank 88% full",
        "Last auto-exercise ran smoothly with 0.4s sync time"
      ],
      preventionProtocol: "Keep fuel biocide additive fresh; conduct monthly 30-minute full-load bank test."
    }
  }
];
