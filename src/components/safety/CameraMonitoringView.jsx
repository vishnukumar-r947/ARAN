import React, { useState, useEffect } from 'react';
import { Video, ShieldCheck, AlertCircle, Eye, RefreshCw, ZoomIn, Camera, Layers, AlertTriangle } from 'lucide-react';
import { useMachineData } from '../../context/MachineDataContext';
import { useLanguage } from '../../context/LanguageContext';

export default function CameraMonitoringView({ onTriggerAlertModal }) {
  const { safetyEvents } = useMachineData();
  const { t } = useLanguage();
  const [selectedZone, setSelectedZone] = useState('zoneA');
  const [boundingBoxesVisible, setBoundingBoxesVisible] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const zones = [
    { id: 'zoneA', name: t('zoneA', 'Bay A - CNC Precision Section'), camId: 'CAM-01', risk: 'Elevated', riskColor: '#f59e0b', type: 'Machining Floor' },
    { id: 'zoneB', name: t('zoneB', 'Bay B - Material Handling'), camId: 'CAM-02', risk: 'Normal', riskColor: '#10b981', type: 'Conveyor & Logistics' },
    { id: 'zoneC', name: t('zoneC', 'Bay C - Chemical & Slurry Bay'), camId: 'CAM-03', risk: 'Critical', riskColor: '#ef4444', type: 'Hazardous Slurry Area' },
    { id: 'zoneD', name: t('zoneD', 'Bay D - Press & Stamping'), camId: 'CAM-04', risk: 'Normal', riskColor: '#10b981', type: 'Hydraulic Forming' }
  ];

  const currentZoneObj = zones.find(z => z.id === selectedZone) || zones[0];

  return (
    <div className="sentinel-card" style={{ padding: '1.25rem' }}>
      
      {/* Header & Zone Switcher Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Video style={{ width: '1.25rem', height: '1.25rem', color: 'var(--color-primary)' }} />
            <h3 style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {t('liveCameraFeeds', 'Simulated CCTV Computer Vision Feed')}
            </h3>
            <span style={{ fontSize: '0.6875rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '4px', backgroundColor: 'rgba(56, 189, 248, 0.15)', color: '#0284c7', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
              EDGE AI INFERENCE
            </span>
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
            Real-time MSME Factory Floor Video Analytics • PPE & Restricted Perimeter Sentry (Demo Feed)
          </p>
        </div>

        {/* Zone Switcher Tabs */}
        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {zones.map(z => (
            <button
              key={z.id}
              onClick={() => setSelectedZone(z.id)}
              style={{
                padding: '0.4rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: selectedZone === z.id ? 'var(--color-primary)' : 'var(--border-color)',
                backgroundColor: selectedZone === z.id ? 'var(--color-primary-light)' : 'var(--bg-surface)',
                color: selectedZone === z.id ? 'var(--color-primary)' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.15s ease'
              }}
            >
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: z.riskColor }} />
              {z.camId}
            </button>
          ))}
        </div>
      </div>

      {/* High-Fidelity Simulated CCTV Viewport (Guaranteed Non-Empty / Rich Industrial Scene) */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(300px, 45vw, 440px)',
        minHeight: '280px',
        backgroundColor: '#0f172a',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid #334155',
        boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
      }}>
        
        {/* ========================================================= */}
        {/* Procedural Visual Environment per Camera Bay              */}
        {/* ========================================================= */}

        {/* CAM-01: Bay A - CNC Precision Machining Area */}
        {selectedZone === 'zoneA' && (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="0 0 800 440" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="cncWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="cncFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#090d16" />
                </linearGradient>
                <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="50%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="safetyZoneA" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(245, 158, 11, 0.15)" />
                  <stop offset="100%" stopColor="rgba(245, 158, 11, 0.05)" />
                </linearGradient>
              </defs>

              {/* Factory Wall & High Bay Lights */}
              <rect x="0" y="0" width="800" height="260" fill="url(#cncWallGrad)" />
              {/* Overhead High-Bay Industrial Light Fixtures */}
              {[120, 280, 480, 680].map((lx, i) => (
                <g key={`light-${i}`}>
                  <rect x={lx - 25} y="10" width="50" height="12" rx="3" fill="#64748b" />
                  <polygon points={`${lx - 20},22 ${lx + 20},22 ${lx + 45},120 ${lx - 45},120`} fill="rgba(255,255,255,0.06)" />
                  <ellipse cx={lx} cy="22" rx="18" ry="4" fill="#ffffff" opacity="0.9" />
                </g>
              ))}

              {/* Structural Steel Beams / Girders */}
              <line x1="0" y1="40" x2="800" y2="40" stroke="#334155" strokeWidth="6" />
              <line x1="200" y1="0" x2="200" y2="260" stroke="#334155" strokeWidth="4" />
              <line x1="600" y1="0" x2="600" y2="260" stroke="#334155" strokeWidth="4" />

              {/* Epoxy Industrial Floor */}
              <rect x="0" y="260" width="800" height="180" fill="url(#cncFloorGrad)" />
              <line x1="0" y1="260" x2="800" y2="260" stroke="#475569" strokeWidth="3" />
              {/* Floor Perspective & Warning Walkways */}
              <line x1="0" y1="440" x2="320" y2="260" stroke="#334155" strokeWidth="1.5" strokeDasharray="6 4" />
              <line x1="800" y1="440" x2="480" y2="260" stroke="#334155" strokeWidth="1.5" strokeDasharray="6 4" />
              
              {/* Yellow Safe Operator Zone Markings */}
              <polygon points="280,270 520,270 580,430 220,430" fill="url(#safetyZoneA)" stroke="#f59e0b" strokeWidth="2" strokeDasharray="8 6" />

              {/* CNC Machine Unit 1 (Left - VMC 850 High Speed) */}
              <g transform="translate(50, 110)">
                <rect x="0" y="0" width="220" height="230" rx="8" fill="url(#metalGrad)" stroke="#64748b" strokeWidth="2" />
                {/* CNC Top Ventilation & Light Stack */}
                <rect x="180" y="-35" width="16" height="35" fill="#334155" />
                <circle cx="188" cy="-28" r="5" fill="#10b981" />
                <circle cx="188" cy="-14" r="5" fill="#f59e0b" opacity="0.4" />
                {/* Operator Window / Acrylic Door */}
                <rect x="25" y="30" width="170" height="120" rx="4" fill="#090d16" stroke="#38bdf8" strokeWidth="2" />
                {/* Spindle & Milling Tool Head Inside Window */}
                <rect x="95" y="30" width="30" height="45" fill="#64748b" />
                <polygon points="102,75 118,75 110,95" fill="#38bdf8" />
                <circle cx="110" cy="115" r="18" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 2" />
                {/* CNC Digital Control Panel (Fanuc Controller Screen) */}
                <rect x="195" y="45" width="45" height="75" rx="3" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
                <rect x="200" y="52" width="35" height="25" fill="#0284c7" opacity="0.85" />
                <circle cx="210" cy="90" r="3" fill="#10b981" />
                <circle cx="225" cy="90" r="3" fill="#ef4444" />
                <text x="35" y="20" fill="#38bdf8" fontSize="11" fontWeight="bold" fontFamily="monospace">CNC-01: VMC-850 [ACTIVE]</text>
              </g>

              {/* CNC Machine Unit 2 (Right - Lathe CNC-02) */}
              <g transform="translate(530, 120)">
                <rect x="0" y="0" width="220" height="220" rx="8" fill="url(#metalGrad)" stroke="#64748b" strokeWidth="2" />
                <rect x="20" y="-30" width="14" height="30" fill="#334155" />
                <circle cx="27" cy="-22" r="4" fill="#10b981" />
                {/* Machine Shield Window */}
                <rect x="25" y="30" width="170" height="110" rx="4" fill="#090d16" stroke="#10b981" strokeWidth="2" />
                <rect x="70" y="50" width="80" height="50" fill="#334155" rx="3" />
                <circle cx="110" cy="75" r="14" fill="#475569" stroke="#64748b" strokeWidth="2" />
                <text x="30" y="20" fill="#10b981" fontSize="11" fontWeight="bold" fontFamily="monospace">CNC-02: SLANT BED [98% EFF]</text>
              </g>

              {/* ========================================================= */}
              {/* REALISTIC WORKER 1: Safe CNC Operator W-101                */}
              {/* ========================================================= */}
              <g transform="translate(305, 195)">
                {/* Shadow on epoxy floor */}
                <ellipse cx="30" cy="148" rx="26" ry="7" fill="rgba(0, 0, 0, 0.45)" />

                {/* Steel-Toe Safety Boots (Detailed) */}
                <path d="M 12 135 L 26 135 L 29 146 L 8 146 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
                <rect x="8" y="143" width="10" height="4" rx="2" fill="#64748b" />
                <path d="M 34 135 L 48 135 L 51 146 L 30 146 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.2" />
                <rect x="30" y="143" width="10" height="4" rx="2" fill="#64748b" />

                {/* Heavy Industrial Work Trousers (Navy Blue with knee pads & seams) */}
                <path d="M 14 78 L 26 78 L 26 136 L 14 136 Z" fill="#1e293b" />
                <path d="M 34 78 L 46 78 L 46 136 L 34 136 Z" fill="#1e293b" />
                {/* Reinforced Kneepads */}
                <rect x="13" y="102" width="14" height="15" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                <rect x="33" y="102" width="14" height="15" rx="3" fill="#0f172a" stroke="#334155" strokeWidth="1" />
                {/* Utility Tool Belt with pouch */}
                <rect x="10" y="74" width="40" height="6" rx="2" fill="#78350f" />
                <rect x="38" y="78" width="10" height="14" rx="2" fill="#451a03" />

                {/* Torso & High-Visibility Neon Orange Safety Vest */}
                <path d="M 10 28 L 50 28 L 47 76 L 13 76 Z" fill="#ea580c" />
                {/* High-Vis Fluorescent Silver Reflective Strips (Cross-Harness) */}
                <path d="M 18 28 L 30 76 L 24 76 L 14 28 Z" fill="#f1f5f9" opacity="0.95" />
                <path d="M 42 28 L 30 76 L 36 76 L 46 28 Z" fill="#f1f5f9" opacity="0.95" />
                <rect x="11" y="48" width="38" height="6" fill="#f1f5f9" opacity="0.95" />
                <rect x="12" y="64" width="36" height="5" fill="#f1f5f9" opacity="0.95" />
                {/* ID Badge on Chest */}
                <rect x="36" y="36" width="9" height="12" rx="1.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.5" />
                <rect x="38" y="38" width="5" height="4" fill="#0284c7" />

                {/* Arms (Holding CNC Micrometer / Control Dial) */}
                {/* Left Arm & Glove */}
                <path d="M 12 30 Q -4 48 10 60" fill="none" stroke="#ea580c" strokeWidth="9" strokeLinecap="round" />
                <circle cx="10" cy="60" r="5" fill="#0284c7" /> {/* Safety Glove */}
                {/* Right Arm extended to Handwheel */}
                <path d="M 48 30 Q 64 45 52 64" fill="none" stroke="#ea580c" strokeWidth="9" strokeLinecap="round" />
                <circle cx="52" cy="64" r="5" fill="#0284c7" />

                {/* Neck */}
                <rect x="25" y="20" width="10" height="10" rx="2" fill="#d97706" />

                {/* Head (Natural Skin Tone) */}
                <circle cx="30" cy="18" r="9" fill="#fcd34d" />
                {/* Protective Safety Glasses */}
                <rect x="27" y="16" width="12" height="4" rx="1.5" fill="#0284c7" opacity="0.9" />

                {/* Industrial Hard Hat (Yellow with brim, suspension ridge & chin strap) */}
                <path d="M 17 12 Q 30 -2 43 12 L 47 16 L 13 16 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
                <path d="M 28 0 L 32 0 L 32 12 L 28 12 Z" fill="#d97706" /> {/* Top Ridge */}
                <path d="M 20 16 Q 30 26 40 16" fill="none" stroke="#78350f" strokeWidth="1" /> {/* Chin strap */}
              </g>

              {/* ========================================================= */}
              {/* REALISTIC WORKER 2: Violator W-104 (NO HELMET / CASUAL)    */}
              {/* ========================================================= */}
              <g transform="translate(455, 205)">
                {/* Shadow */}
                <ellipse cx="30" cy="148" rx="24" ry="7" fill="rgba(0, 0, 0, 0.45)" />

                {/* Casual Shoes */}
                <path d="M 12 136 L 26 136 L 28 146 L 10 146 Z" fill="#1e293b" />
                <path d="M 34 136 L 48 136 L 50 146 L 32 146 Z" fill="#1e293b" />

                {/* Jeans / Pants */}
                <path d="M 14 78 L 26 78 L 26 137 L 14 137 Z" fill="#334155" />
                <path d="M 34 78 L 46 78 L 46 137 L 34 137 Z" fill="#334155" />

                {/* Dark Casual Shirt (No Safety Vest!) */}
                <path d="M 10 28 L 50 28 L 46 76 L 14 76 Z" fill="#475569" />

                {/* Arms reaching awkwardly into machine spindle */}
                <path d="M 12 32 Q -2 50 6 68" fill="none" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
                <circle cx="6" cy="68" r="4.5" fill="#fcd34d" />
                <path d="M 48 32 Q 68 44 78 36" fill="none" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
                <circle cx="78" cy="36" r="4.5" fill="#fcd34d" />

                {/* Head with Natural Brown Hair (NO HELMET VIOLATION) */}
                <circle cx="30" cy="18" r="9.5" fill="#451a03" />
                <circle cx="30" cy="19" r="8" fill="#fcd34d" />
                {/* Hair Outline */}
                <path d="M 20 18 Q 30 6 40 18 Q 38 10 30 10 Q 22 10 20 18 Z" fill="#451a03" />
              </g>
            </svg>
          </div>
        )}

        {/* CAM-02: Bay B - Material Handling & Conveyor */}
        {selectedZone === 'zoneB' && (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="0 0 800 440" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="whFloor" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>

              {/* Warehouse Wall & Storage Racks */}
              <rect x="0" y="0" width="800" height="440" fill="url(#whFloor)" />

              {/* Heavy Duty Pallet Racks in Background */}
              {[40, 220, 400, 580].map((rx, idx) => (
                <g key={`rack-${idx}`}>
                  <rect x={rx} y="30" width="160" height="180" fill="none" stroke="#ea580c" strokeWidth="3" />
                  <line x1={rx} y1="90" x2={rx + 160} y2="90" stroke="#ea580c" strokeWidth="3" />
                  <line x1={rx} y1="150" x2={rx + 160} y2="150" stroke="#ea580c" strokeWidth="3" />
                  {/* Pallets on shelves */}
                  <rect x={rx + 15} y="45" width="60" height="40" rx="3" fill="#d97706" />
                  <rect x={rx + 85} y="40" width="60" height="45" rx="3" fill="#0284c7" />
                  <rect x={rx + 20} y="105" width="55" height="40" rx="3" fill="#10b981" />
                  <rect x={rx + 85} y="110" width="60" height="35" rx="3" fill="#64748b" />
                </g>
              ))}

              {/* Main Automated Industrial Roller Conveyor */}
              <polygon points="60,330 740,240 740,285 60,375" fill="#334155" stroke="#0284c7" strokeWidth="2.5" />
              <polygon points="60,330 740,240 740,252 60,342" fill="#1e293b" />
              
              {/* Conveyor Rollers */}
              {[...Array(16)].map((_, i) => (
                <line key={i} x1={90 + i * 40} y1={326 - i * 5.3} x2={110 + i * 40} y2={362 - i * 5.3} stroke="#64748b" strokeWidth="4" />
              ))}

              {/* Conveyor Transport Crates */}
              <rect x="220" y="275" width="60" height="45" fill="#d97706" rx="4" stroke="#fef08a" strokeWidth="1.5" />
              <text x="232" y="302" fill="#ffffff" fontSize="9" fontWeight="bold">BOX #204</text>
              <rect x="420" y="248" width="65" height="45" fill="#0284c7" rx="4" stroke="#bfdbfe" strokeWidth="1.5" />
              <text x="432" y="275" fill="#ffffff" fontSize="9" fontWeight="bold">BOX #205</text>
              <rect x="600" y="222" width="55" height="40" fill="#10b981" rx="4" stroke="#bbf7d0" strokeWidth="1.5" />

              {/* Forklift in Transit (Left Bay) */}
              <g transform="translate(100, 250)">
                <ellipse cx="65" cy="115" rx="55" ry="12" fill="rgba(0,0,0,0.5)" />
                {/* Forklift Body */}
                <rect x="20" y="45" width="105" height="50" rx="8" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
                {/* Overhead Rollbar Cage */}
                <rect x="45" y="-15" width="55" height="60" fill="none" stroke="#1e293b" strokeWidth="5" />
                <line x1="45" y1="5" x2="100" y2="5" stroke="#1e293b" strokeWidth="3" />
                {/* Wheels */}
                <circle cx="38" cy="98" r="18" fill="#0f172a" stroke="#475569" strokeWidth="4" />
                <circle cx="105" cy="98" r="16" fill="#0f172a" stroke="#475569" strokeWidth="4" />
                {/* Mast & Forks */}
                <rect x="125" y="-10" width="10" height="105" fill="#334155" />
                <rect x="125" y="75" width="45" height="10" fill="#64748b" />
                
                {/* Realistic Driver with Yellow Helmet & High-Vis Vest */}
                <circle cx="68" cy="8" r="9" fill="#fcd34d" />
                <path d="M 57 2 Q 68 -8 79 2 L 82 7 L 54 7 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.2" />
                <rect x="58" y="18" width="22" height="28" rx="3" fill="#10b981" />
                <line x1="60" y1="28" x2="78" y2="28" stroke="#ffffff" strokeWidth="3" />
                {/* Arms on Steering Wheel */}
                <path d="M 58 22 L 80 32" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
                <circle cx="82" cy="32" r="8" fill="none" stroke="#0f172a" strokeWidth="3" />
              </g>

              {/* Realistic Maintenance Worker W-103 inspecting conveyor motor */}
              <g transform="translate(680, 220)">
                <ellipse cx="25" cy="138" rx="20" ry="6" fill="rgba(0,0,0,0.4)" />
                {/* Safety Boots */}
                <rect x="12" y="125" width="12" height="14" rx="2" fill="#0f172a" />
                <rect x="28" y="125" width="12" height="14" rx="2" fill="#0f172a" />
                {/* Work Pants */}
                <rect x="12" y="70" width="12" height="58" fill="#1e293b" />
                <rect x="28" y="70" width="12" height="58" fill="#1e293b" />
                {/* High Vis Vest */}
                <path d="M 8 26 L 44 26 L 40 70 L 12 70 Z" fill="#10b981" />
                <line x1="10" y1="44" x2="42" y2="44" stroke="#ffffff" strokeWidth="4" />
                {/* Clipboard */}
                <rect x="36" y="38" width="14" height="20" rx="1.5" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
                {/* Head & White Hard Hat */}
                <circle cx="26" cy="16" r="8.5" fill="#fcd34d" />
                <path d="M 16 10 Q 26 -2 36 10 L 39 14 L 13 14 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
              </g>

              {/* Forklift Corridor Boundary Floor Striping */}
              <line x1="80" y1="410" x2="720" y2="410" stroke="#f59e0b" strokeWidth="4" strokeDasharray="14 10" />
            </svg>
          </div>
        )}

        {/* CAM-03: Bay C - Chemical & Slurry Bay (Critical Hazard Area) */}
        {selectedZone === 'zoneC' && (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="0 0 800 440" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="chemBg" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#090d16" />
                </linearGradient>
                <linearGradient id="vatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="50%" stopColor="#64748b" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="800" height="440" fill="url(#chemBg)" />

              {/* Industrial Chemical Storage Silos / Vats */}
              <g transform="translate(60, 60)">
                <rect x="0" y="20" width="130" height="260" rx="20" fill="url(#vatGrad)" stroke="#475569" strokeWidth="2.5" />
                <rect x="15" y="70" width="100" height="15" rx="3" fill="#f59e0b" />
                <text x="22" y="81" fill="#000" fontSize="9" fontWeight="bold">SULFURIC ACID 40%</text>
                {/* Level Gauge Tube */}
                <rect x="110" y="95" width="8" height="130" rx="4" fill="#0f172a" stroke="#94a3b8" />
                <rect x="111" y="145" width="6" height="78" rx="2" fill="#ef4444" />
              </g>

              <g transform="translate(220, 90)">
                <rect x="0" y="20" width="110" height="230" rx="16" fill="url(#vatGrad)" stroke="#475569" strokeWidth="2.5" />
                <rect x="15" y="60" width="80" height="15" rx="3" fill="#10b981" />
                <text x="22" y="71" fill="#000" fontSize="8" fontWeight="bold">SLURRY TANK #02</text>
                <rect x="90" y="85" width="8" height="110" rx="4" fill="#0f172a" stroke="#94a3b8" />
                <rect x="91" y="115" width="6" height="78" rx="2" fill="#10b981" />
              </g>

              {/* Heavy Duty Slurry Pump 03 */}
              <g transform="translate(380, 200)">
                <rect x="0" y="0" width="170" height="140" rx="10" fill="#334155" stroke="#ef4444" strokeWidth="2.5" />
                {/* Volute / Pump Casing */}
                <circle cx="70" cy="70" r="45" fill="#1e293b" stroke="#ef4444" strokeWidth="3" />
                <circle cx="70" cy="70" r="20" fill="#ef4444" opacity="0.7" />
                {/* Electric Drive Motor */}
                <rect x="115" y="30" width="80" height="80" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                {[...Array(6)].map((_, i) => (
                  <line key={i} x1={125 + i * 10} y1="30" x2={125 + i * 10} y2={110} stroke="#475569" strokeWidth="2" />
                ))}
              </g>

              {/* High Pressure Chemical Pipe Manifolds */}
              <path d="M 125 80 L 125 40 L 450 40 L 450 200" fill="none" stroke="#f59e0b" strokeWidth="12" />
              <path d="M 450 340 L 450 395 L 750 395" fill="none" stroke="#ef4444" strokeWidth="14" />

              {/* RED HAZARD PERIMETER (Critical Restricted Chemical Zone) */}
              <rect x="340" y="170" width="310" height="210" fill="rgba(239, 68, 68, 0.15)" stroke="#ef4444" strokeWidth="3" strokeDasharray="10 6" />
              {/* Yellow/Black Diagonal Caution Borders */}
              <line x1="340" y1="170" x2="650" y2="170" stroke="#f59e0b" strokeWidth="8" strokeDasharray="16 16" />
              <line x1="340" y1="380" x2="650" y2="380" stroke="#f59e0b" strokeWidth="8" strokeDasharray="16 16" />

              {/* Realistic Intruder Worker W-106 Inside Restricted Slurry Zone */}
              <g transform="translate(505, 195)">
                <ellipse cx="30" cy="148" rx="24" ry="7" fill="rgba(239, 68, 68, 0.3)" />
                {/* Safety Chemical Resistant Rubber Boots */}
                <rect x="12" y="132" width="14" height="16" rx="2" fill="#f59e0b" />
                <rect x="34" y="132" width="14" height="16" rx="2" fill="#f59e0b" />
                {/* Chemical Suit Pants */}
                <path d="M 12 78 L 26 78 L 26 134 L 12 134 Z" fill="#ea580c" />
                <path d="M 34 78 L 48 78 L 48 134 L 34 134 Z" fill="#ea580c" />
                {/* Hazard Suit Jacket */}
                <path d="M 8 28 L 52 28 L 48 78 L 12 78 Z" fill="#ea580c" />
                <rect x="10" y="52" width="40" height="6" fill="#fef08a" />
                {/* Chemical Respirator Mask on Face */}
                <circle cx="30" cy="18" r="9" fill="#fcd34d" />
                <rect x="25" y="16" width="10" height="8" rx="3" fill="#1e293b" />
                {/* Red Warning Hard Hat */}
                <path d="M 17 12 Q 30 -2 43 12 L 47 16 L 13 16 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        )}

        {/* CAM-04: Bay D - Press & Hydraulic Stamping Section */}
        {selectedZone === 'zoneD' && (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="0 0 800 440" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="pressWall" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="ramMetal" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="800" height="440" fill="url(#pressWall)" />

              {/* Massive 200-Ton Hydraulic Stamping Press 05 */}
              <g transform="translate(180, 50)">
                {/* Crown / Top Cylinder Head */}
                <rect x="40" y="20" width="360" height="75" rx="8" fill="#334155" stroke="#38bdf8" strokeWidth="2.5" />
                <text x="90" y="65" fill="#38bdf8" fontSize="16" fontWeight="bold" fontFamily="sans-serif">200-TON HYDRAULIC FORMING PRESS</text>
                <circle cx="370" cy="58" r="14" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                
                {/* 4 Massive Chrome Tie-Rods */}
                <rect x="60" y="95" width="30" height="200" fill="url(#ramMetal)" stroke="#334155" />
                <rect x="130" y="95" width="24" height="200" fill="#1e293b" />
                <rect x="290" y="95" width="24" height="200" fill="#1e293b" />
                <rect x="350" y="95" width="30" height="200" fill="url(#ramMetal)" stroke="#334155" />

                {/* Hydraulic Ram Slide / Punch Die */}
                <rect x="85" y="140" width="270" height="50" rx="4" fill="#0284c7" stroke="#e2e8f0" strokeWidth="2.5" />
                <text x="175" y="172" fill="#ffffff" fontSize="13" fontWeight="bold">UPPER DIE #P-42</text>

                {/* Bolster Plate Bed Base */}
                <rect x="20" y="295" width="400" height="60" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <rect x="85" y="275" width="270" height="25" fill="#475569" />

                {/* Optical Safety Light Curtain (Active Green Laser Grid) */}
                <rect x="35" y="105" width="10" height="190" rx="3" fill="#10b981" />
                <rect x="395" y="105" width="10" height="190" rx="3" fill="#10b981" />
                {[...Array(10)].map((_, i) => (
                  <line key={i} x1="45" y1={120 + i * 18} x2="395" y2={120 + i * 18} stroke="#10b981" strokeWidth="1.5" opacity="0.55" strokeDasharray="6 3" />
                ))}
              </g>

              {/* Realistic Stamping Operator W-105 Standing Safely at Dual-Palm Interlock Station */}
              <g transform="translate(100, 200)">
                <ellipse cx="30" cy="148" rx="25" ry="7" fill="rgba(0,0,0,0.45)" />
                {/* Steel Boots */}
                <rect x="12" y="134" width="14" height="14" rx="2" fill="#0f172a" />
                <rect x="34" y="134" width="14" height="14" rx="2" fill="#0f172a" />
                {/* Overalls */}
                <path d="M 12 76 L 26 76 L 26 136 L 12 136 Z" fill="#1e293b" />
                <path d="M 34 76 L 48 76 L 48 136 L 34 136 Z" fill="#1e293b" />
                {/* High Vis Vest with Dual Palms on Controls */}
                <path d="M 10 26 L 50 26 L 46 76 L 14 76 Z" fill="#0284c7" />
                <line x1="12" y1="42" x2="48" y2="42" stroke="#f1f5f9" strokeWidth="4" />
                <line x1="14" y1="58" x2="46" y2="58" stroke="#f1f5f9" strokeWidth="4" />
                
                {/* Dual-Hand Control Station Podium */}
                <rect x="58" y="80" width="34" height="68" fill="#334155" rx="3" stroke="#64748b" strokeWidth="1.5" />
                <circle cx="66" cy="78" r="6" fill="#10b981" />
                <circle cx="84" cy="78" r="6" fill="#10b981" />
                
                {/* Hands on dual buttons */}
                <path d="M 46 32 L 66 76" stroke="#0284c7" strokeWidth="8" strokeLinecap="round" />
                <path d="M 48 32 L 84 76" stroke="#0284c7" strokeWidth="8" strokeLinecap="round" />

                {/* Head, Safety Glasses & Yellow Hard Hat */}
                <circle cx="30" cy="16" r="9" fill="#fcd34d" />
                <rect x="26" y="14" width="12" height="4" rx="1.5" fill="#38bdf8" />
                <path d="M 17 10 Q 30 -4 43 10 L 47 14 L 13 14 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" />
              </g>
            </svg>
          </div>
        )}

        {/* Scanline CRT overlay effect */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.15) 50%)',
          backgroundSize: '100% 4px',
          pointerEvents: 'none'
        }} />

        {/* Top CCTV Info Bar */}
        <div style={{
          position: 'absolute',
          top: '0.85rem',
          left: '1rem',
          right: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: '#ffffff',
          fontSize: '0.75rem',
          fontFamily: 'monospace',
          textShadow: '0 0 8px rgba(0,0,0,0.9)',
          zIndex: 20
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.2rem 0.55rem', borderRadius: '4px', backgroundColor: '#dc2626', fontWeight: 700, animation: 'pulse 1.5s infinite' }}>
              ● LIVE REC
            </span>
            <span style={{ color: '#38bdf8', fontWeight: 700 }}>
              {currentZoneObj.camId} • {currentZoneObj.name}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: '#38bdf8', fontWeight: 700, backgroundColor: 'rgba(2,132,199,0.2)', padding: '0.15rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(56,189,248,0.4)' }}>
              ARAN CV SENTRY
            </span>
            <span style={{ color: '#94a3b8' }}>FPS: 30.0 • LATENCY: 12ms</span>
            <span style={{ color: '#e2e8f0', fontWeight: 700 }}>{currentTime}</span>
          </div>
        </div>

        {/* Target Reticle Crosshairs in Center */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60px',
          height: '60px',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }}>
          <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '1px', backgroundColor: 'rgba(56, 189, 248, 0.3)' }} />
          <div style={{ position: 'absolute', left: '50%', top: '0', bottom: '0', width: '1px', backgroundColor: 'rgba(56, 189, 248, 0.3)' }} />
        </div>

        {/* AI Bounding Boxes Layer */}
        {boundingBoxesVisible && (
          <>
            {/* Box 1: Safe Operator W-101 on CAM-01 (Green Box) */}
            {selectedZone === 'zoneA' && (
              <div style={{
                position: 'absolute',
                top: '44%',
                left: '38%',
                width: '100px',
                height: '175px',
                border: '2px solid #10b981',
                borderRadius: '4px',
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)',
                zIndex: 15
              }}>
                <div style={{ position: 'absolute', top: '-24px', left: '-2px', backgroundColor: '#10b981', color: '#090d16', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '2px 2px 0 0', display: 'flex', alignItems: 'center', gap: '0.25rem', whiteSpace: 'nowrap' }}>
                  <ShieldCheck style={{ width: '0.75rem', height: '0.75rem' }} /> W-101 [PPE 100% • 99.2%]
                </div>
                <div style={{ position: 'absolute', top: '4px', right: '4px', fontSize: '0.55rem', fontWeight: 700, color: '#10b981', backgroundColor: 'rgba(0,0,0,0.7)', padding: '1px 3px', borderRadius: '2px' }}>
                  HELMET: OK | VEST: OK
                </div>
              </div>
            )}

            {/* Box 2: Violation Operator W-104 on CAM-01 (Pulsing Red Box - No Helmet) */}
            {selectedZone === 'zoneA' && (
              <div 
                onClick={() => onTriggerAlertModal && onTriggerAlertModal(safetyEvents[0])}
                style={{
                  position: 'absolute',
                  top: '46%',
                  left: '56%',
                  width: '105px',
                  height: '175px',
                  border: '2px solid #ef4444',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(239, 68, 68, 0.22)',
                  cursor: 'pointer',
                  boxShadow: '0 0 20px rgba(239, 68, 68, 0.8)',
                  animation: 'pulse 1.5s infinite',
                  zIndex: 15
                }}
              >
                <div style={{ position: 'absolute', top: '-24px', left: '-2px', backgroundColor: '#ef4444', color: '#ffffff', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '2px 2px 0 0', display: 'flex', alignItems: 'center', gap: '0.25rem', whiteSpace: 'nowrap' }}>
                  <AlertCircle style={{ width: '0.75rem', height: '0.75rem' }} /> W-104: NO HELMET (98.4%)
                </div>
                <div style={{ position: 'absolute', top: '4px', right: '4px', fontSize: '0.55rem', fontWeight: 700, color: '#ef4444', backgroundColor: 'rgba(0,0,0,0.85)', padding: '1px 4px', borderRadius: '2px' }}>
                  NO VEST • NO HELMET
                </div>

                <div style={{ position: 'absolute', bottom: '4px', left: '4px', right: '4px', backgroundColor: 'rgba(0,0,0,0.85)', color: '#ef4444', fontSize: '0.6rem', fontWeight: 800, padding: '0.2rem 0.3rem', textAlign: 'center', borderRadius: '2px' }}>
                  CLICK TO ACKNOWLEDGE
                </div>
              </div>
            )}

            {/* Box 3: Safe Forklift Corridor on CAM-02 (Green Box) */}
            {selectedZone === 'zoneB' && (
              <div style={{
                position: 'absolute',
                top: '56%',
                left: '14%',
                width: '190px',
                height: '125px',
                border: '2px solid #10b981',
                borderRadius: '4px',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)',
                zIndex: 15
              }}>
                <div style={{ position: 'absolute', top: '-24px', left: '-2px', backgroundColor: '#10b981', color: '#090d16', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '2px 2px 0 0', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <ShieldCheck style={{ width: '0.75rem', height: '0.75rem' }} /> FORKLIFT-02 (Safe • 5.4 km/h)
                </div>
              </div>
            )}

            {/* Box 4: Chemical Bay Zone C Restricted Intrusion (Pulsing Red Box) */}
            {selectedZone === 'zoneC' && (
              <div 
                onClick={() => onTriggerAlertModal && onTriggerAlertModal(safetyEvents[1])}
                style={{
                  position: 'absolute',
                  top: '44%',
                  left: '59%',
                  width: '110px',
                  height: '175px',
                  border: '2px solid #ef4444',
                  borderRadius: '4px',
                  backgroundColor: 'rgba(239, 68, 68, 0.28)',
                  cursor: 'pointer',
                  boxShadow: '0 0 25px rgba(239, 68, 68, 0.9)',
                  animation: 'pulse 1.2s infinite',
                  zIndex: 15
                }}
              >
                <div style={{ position: 'absolute', top: '-24px', left: '-2px', backgroundColor: '#ef4444', color: '#ffffff', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '2px 2px 0 0', display: 'flex', alignItems: 'center', gap: '0.25rem', whiteSpace: 'nowrap' }}>
                  <AlertCircle style={{ width: '0.75rem', height: '0.75rem' }} /> W-106: RESTRICTED ZONE
                </div>

                <div style={{ position: 'absolute', bottom: '4px', left: '4px', right: '4px', backgroundColor: 'rgba(0,0,0,0.85)', color: '#ef4444', fontSize: '0.6rem', fontWeight: 800, padding: '0.2rem 0.3rem', textAlign: 'center', borderRadius: '2px' }}>
                  EMERGENCY ACTION REQ
                </div>
              </div>
            )}

            {/* Box 5: Safe Stamping Operator on CAM-04 (Green Box) */}
            {selectedZone === 'zoneD' && (
              <div style={{
                position: 'absolute',
                top: '45%',
                left: '12%',
                width: '100px',
                height: '175px',
                border: '2px solid #10b981',
                borderRadius: '4px',
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)',
                zIndex: 15
              }}>
                <div style={{ position: 'absolute', top: '-24px', left: '-2px', backgroundColor: '#10b981', color: '#090d16', fontSize: '0.65rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '2px 2px 0 0', display: 'flex', alignItems: 'center', gap: '0.25rem', whiteSpace: 'nowrap' }}>
                  <ShieldCheck style={{ width: '0.75rem', height: '0.75rem' }} /> W-105 [PPE 100% • Interlock OK]
                </div>
              </div>
            )}
          </>
        )}

        {/* Bottom CCTV Control Toolbar */}
        <div style={{
          position: 'absolute',
          bottom: '0.65rem',
          left: '0.75rem',
          right: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.4rem',
          zIndex: 20
        }}>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setBoundingBoxesVisible(!boundingBoxesVisible)}
              style={{
                padding: '0.35rem 0.65rem',
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '6px',
                fontSize: '0.7rem',
                fontWeight: 600,
                cursor: 'pointer',
                backdropFilter: 'blur(6px)'
              }}
            >
              {boundingBoxesVisible ? 'Hide AI Detection' : 'Show AI Detection'}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ color: '#ffffff', fontSize: '0.7rem', backgroundColor: 'rgba(0,0,0,0.7)', padding: '0.25rem 0.5rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
              Zone: <strong style={{ color: currentZoneObj.riskColor }}>{currentZoneObj.risk}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
