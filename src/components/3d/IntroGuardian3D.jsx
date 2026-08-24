import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Shield, Cpu, Activity, ArrowRight, Sparkles, CheckCircle2, Zap } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function IntroGuardian3D({ onComplete }) {
  const mountRef = useRef(null);
  const [secondsRemaining, setSecondsRemaining] = useState(3);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070b14, 0.025);

    const width = currentMount.clientWidth || window.innerWidth;
    const height = currentMount.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0.5, 6.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.6;
    currentMount.innerHTML = '';
    currentMount.appendChild(renderer.domElement);

    // Master Group for 3D Industrial Machine
    const machineAssembly = new THREE.Group();
    scene.add(machineAssembly);

    // ==========================================
    // 1. VIVID 3D INDUSTRIAL MACHINE MODEL
    // ==========================================

    // Heavy Cast Iron Machine Base / Bed
    const baseBedGeo = new THREE.BoxGeometry(5.2, 0.5, 2.6);
    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.3
    });
    const baseBed = new THREE.Mesh(baseBedGeo, castIronMat);
    baseBed.position.set(0, -1.55, 0);
    machineAssembly.add(baseBed);

    // Machine Base Fastener Rails (Steel)
    const railMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.95, roughness: 0.15 });
    const rail1 = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.1, 0.35), railMat);
    rail1.position.set(0, -1.26, 0.85);
    machineAssembly.add(rail1);
    const rail2 = rail1.clone();
    rail2.position.z = -0.85;
    machineAssembly.add(rail2);

    // Main Finned Motor Housing (Stator with industrial blue finish)
    const statorHousingGroup = new THREE.Group();
    const statorGeo = new THREE.CylinderGeometry(1.25, 1.25, 2.8, 36);
    statorGeo.rotateZ(Math.PI / 2);
    const statorMat = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      metalness: 0.8,
      roughness: 0.25
    });
    const statorMesh = new THREE.Mesh(statorGeo, statorMat);
    statorHousingGroup.add(statorMesh);

    // Stator Cooling Radial Ribs (11 high-contrast silver cooling fins)
    const ribMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.15
    });
    for (let r = 0; r < 11; r++) {
      const ribGeo = new THREE.TorusGeometry(1.32, 0.03, 12, 36);
      ribGeo.rotateY(Math.PI / 2);
      const ribMesh = new THREE.Mesh(ribGeo, ribMat);
      ribMesh.position.set(-1.2 + r * 0.24, 0, 0);
      statorHousingGroup.add(ribMesh);
    }

    // Top Electrical Conduit Junction Box
    const junctionBoxGeo = new THREE.BoxGeometry(0.85, 0.45, 0.65);
    const junctionBoxMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.8, roughness: 0.3 });
    const junctionBox = new THREE.Mesh(junctionBoxGeo, junctionBoxMat);
    junctionBox.position.set(0, 1.45, 0);
    statorHousingGroup.add(junctionBox);

    statorHousingGroup.position.set(-0.6, -0.15, 0);
    machineAssembly.add(statorHousingGroup);

    // Drive Shaft (Precision Mirror Chrome Steel, Rotating)
    const shaftGroup = new THREE.Group();
    const shaftGeo = new THREE.CylinderGeometry(0.28, 0.28, 5.6, 32);
    shaftGeo.rotateZ(Math.PI / 2);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.05
    });
    const shaftMesh = new THREE.Mesh(shaftGeo, chromeMat);
    shaftMesh.position.set(0.8, 0, 0);
    shaftGroup.add(shaftMesh);

    // Precision Interlocking Gear Train
    const createGear = (radius, teethCount, thickness, colorHex) => {
      const gearGroup = new THREE.Group();
      const gearBodyGeo = new THREE.CylinderGeometry(radius, radius, thickness, 32);
      gearBodyGeo.rotateZ(Math.PI / 2);
      const gearMat = new THREE.MeshStandardMaterial({ color: colorHex, metalness: 0.92, roughness: 0.18 });
      const gearBody = new THREE.Mesh(gearBodyGeo, gearMat);
      gearGroup.add(gearBody);

      for (let t = 0; t < teethCount; t++) {
        const angle = (t / teethCount) * Math.PI * 2;
        const toothGeo = new THREE.BoxGeometry(thickness, 0.16, radius * 0.28);
        const toothMesh = new THREE.Mesh(toothGeo, gearMat);
        toothMesh.position.set(0, Math.sin(angle) * (radius + 0.07), Math.cos(angle) * (radius + 0.07));
        toothMesh.rotation.x = -angle;
        gearGroup.add(toothMesh);
      }

      // Cutout Center Hub
      const hubRingGeo = new THREE.TorusGeometry(radius * 0.55, 0.04, 8, 24);
      hubRingGeo.rotateY(Math.PI / 2);
      const hubRing = new THREE.Mesh(hubRingGeo, chromeMat);
      gearGroup.add(hubRing);

      return gearGroup;
    };

    // Primary Drive Gear (Cyan)
    const gear1 = createGear(0.95, 20, 0.25, 0x0284c7);
    gear1.position.set(2.1, -0.15, 0);
    shaftGroup.add(gear1);

    // Secondary Interlocking Meshed Gear (Safety Emerald Green)
    const gear2 = createGear(0.6, 13, 0.22, 0x10b981);
    gear2.position.set(2.1, 1.35, 0);
    machineAssembly.add(gear2);

    // Tertiary Pinion Gear (Warning Amber Orange)
    const gear3 = createGear(0.45, 10, 0.2, 0xf59e0b);
    gear3.position.set(2.1, -1.2, 0.5);
    machineAssembly.add(gear3);

    machineAssembly.add(shaftGroup);

    // Bearing Pillow Blocks (Cast Steel)
    const pillowGeo = new THREE.CylinderGeometry(0.72, 0.72, 0.45, 32);
    pillowGeo.rotateZ(Math.PI / 2);
    const pillowMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.85, roughness: 0.25 });
    
    const pillow1 = new THREE.Mesh(pillowGeo, pillowMat);
    pillow1.position.set(1.2, -0.15, 0);
    machineAssembly.add(pillow1);

    const pillow2 = new THREE.Mesh(pillowGeo, pillowMat);
    pillow2.position.set(3.0, -0.15, 0);
    machineAssembly.add(pillow2);

    // Cooling Fan Cowl & Spinning Impeller Blades (Rear)
    const cowlGeo = new THREE.CylinderGeometry(1.15, 1.15, 0.7, 32);
    cowlGeo.rotateZ(Math.PI / 2);
    const cowl = new THREE.Mesh(cowlGeo, castIronMat);
    cowl.position.set(-2.2, -0.15, 0);
    machineAssembly.add(cowl);

    const fanImpellerGroup = new THREE.Group();
    for (let b = 0; b < 8; b++) {
      const bladeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.8, 0.22), chromeMat);
      bladeMesh.rotation.x = (b * Math.PI) / 4;
      fanImpellerGroup.add(bladeMesh);
    }
    fanImpellerGroup.position.set(-2.2, -0.15, 0);
    machineAssembly.add(fanImpellerGroup);

    // IoT Vibration Sentry Puck (Mounted on Bearing Block with pulsing Green LED)
    const sensorPuckGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.25, 24);
    const sensorPuckMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.1 });
    const sensorPuck = new THREE.Mesh(sensorPuckGeo, sensorPuckMat);
    sensorPuck.position.set(1.2, 0.52, 0);
    machineAssembly.add(sensorPuck);

    const ledGeo = new THREE.SphereGeometry(0.07, 16, 16);
    const ledMat = new THREE.MeshBasicMaterial({ color: 0x10b981 });
    const ledMesh = new THREE.Mesh(ledGeo, ledMat);
    ledMesh.position.set(1.2, 0.68, 0);
    machineAssembly.add(ledMesh);

    // ==========================================
    // 2. AI SCANNING HOLOGRAPHIC LASER EFFECT
    // ==========================================
    const scanPlaneGeo = new THREE.PlaneGeometry(6.5, 3.8);
    const scanPlaneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      wireframe: true
    });
    const scanPlane = new THREE.Mesh(scanPlaneGeo, scanPlaneMat);
    scanPlane.rotation.x = Math.PI / 2;
    scanPlane.position.y = 0.5;
    machineAssembly.add(scanPlane);

    const laserLineGeo = new THREE.CylinderGeometry(0.04, 0.04, 6.2, 16);
    laserLineGeo.rotateZ(Math.PI / 2);
    const laserLineMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const laserLine = new THREE.Mesh(laserLineGeo, laserLineMat);
    laserLine.position.y = 0.5;
    machineAssembly.add(laserLine);

    // Floating Telemetry Particles
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 20;
      particlePositions[i + 1] = (Math.random() - 0.5) * 12;
      particlePositions[i + 2] = (Math.random() - 0.5) * 14;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Ground Floor Isometric Grid
    const gridHelper = new THREE.GridHelper(18, 28, 0x0284c7, 0x1e293b);
    gridHelper.position.y = -1.8;
    scene.add(gridHelper);

    // ==========================================
    // 3. STRONG HIGH-CONTRAST LIGHTING
    // ==========================================
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x38bdf8, 3.0);
    cyanRimLight.position.set(-6, 3, -4);
    scene.add(cyanRimLight);

    const greenFillLight = new THREE.DirectionalLight(0x10b981, 2.2);
    greenFillLight.position.set(0, -4, 4);
    scene.add(greenFillLight);

    // ==========================================
    // 4. ANIMATION LOOP
    // ==========================================
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // High-speed mechanical rotation
      shaftGroup.rotation.x = elapsedTime * 4.0;
      gear2.rotation.x = -elapsedTime * 4.0 * (0.95 / 0.6);
      gear3.rotation.x = -elapsedTime * 4.0 * (0.95 / 0.45);
      fanImpellerGroup.rotation.x = elapsedTime * 4.5;

      // Isometric view angle
      machineAssembly.rotation.y = -0.32 + Math.sin(elapsedTime * 0.35) * 0.22;
      machineAssembly.rotation.x = 0.16 + Math.cos(elapsedTime * 0.28) * 0.06;

      // Laser scan sweep
      const scanY = -1.1 + ((Math.sin(elapsedTime * 2.5) + 1) / 2) * 2.4;
      scanPlane.position.y = scanY;
      laserLine.position.y = scanY;
      laserLine.position.z = Math.sin(elapsedTime * 2.5) * 0.7;

      // LED pulse
      const ledGlow = 0.4 + Math.sin(elapsedTime * 6) * 0.6;
      ledMat.color.setRGB(0.06 * ledGlow, 0.72 * ledGlow, 0.51 * ledGlow);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth;
      const h = currentMount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 9999,
      backgroundColor: '#070b14',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      color: '#ffffff',
      overflow: 'hidden',
      padding: '2.5rem 1.5rem'
    }}>
      {/* 3D Machine Canvas Background */}
      <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />

      {/* Top Header Branding Banner (High Contrast) */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        pointerEvents: 'none'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          padding: '0.45rem 1.25rem',
          borderRadius: '9999px',
          backgroundColor: 'rgba(11, 17, 32, 0.92)',
          border: '1px solid rgba(56, 189, 248, 0.5)',
          color: '#38bdf8',
          fontSize: '0.8125rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 0 25px rgba(2, 132, 199, 0.35)'
        }}>
          <Shield style={{ width: '1.1rem', height: '1.1rem', color: '#10b981' }} />
          ARAN INDUSTRIAL SENTRY ACTIVE
        </div>
      </div>

      {/* Bottom Center Hero Card: ARAN + PREDICT. PROTECT. PREVENT. (Super High Contrast) */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        textAlign: 'center',
        maxWidth: '720px',
        width: '100%',
        padding: '1.5rem 2rem',
        borderRadius: '16px',
        backgroundColor: 'rgba(7, 11, 20, 0.88)',
        border: '1px solid rgba(56, 189, 248, 0.4)',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 15px 40px rgba(0, 0, 0, 0.85), 0 0 30px rgba(2, 132, 199, 0.2)'
      }}>
        {/* Brand Name */}
        <h1 style={{
          fontSize: 'clamp(2.2rem, 8vw, 3.75rem)',
          fontWeight: 900,
          letterSpacing: '-0.02em',
          lineHeight: 1.0,
          marginBottom: '0.5rem',
          color: '#ffffff',
          textShadow: '0 0 35px rgba(56, 189, 248, 0.6), 0 4px 15px rgba(0, 0, 0, 0.9)'
        }}>
          ARAN
        </h1>

        {/* Tagline: PREDICT. PROTECT. PREVENT. (Vivid Glowing Contrast Badges) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          flexWrap: 'wrap',
          margin: '0.75rem 0 1rem 0'
        }}>
          <span style={{
            padding: '0.35rem 0.75rem',
            borderRadius: '8px',
            backgroundColor: 'rgba(2, 132, 199, 0.25)',
            border: '1px solid #38bdf8',
            fontSize: 'clamp(0.8125rem, 3.5vw, 1.125rem)',
            fontWeight: 900,
            color: '#38bdf8',
            letterSpacing: '0.1em',
            textShadow: '0 0 10px rgba(56, 189, 248, 0.8)'
          }}>
            PREDICT.
          </span>
          <span style={{
            padding: '0.35rem 0.75rem',
            borderRadius: '8px',
            backgroundColor: 'rgba(16, 185, 129, 0.25)',
            border: '1px solid #10b981',
            fontSize: 'clamp(0.8125rem, 3.5vw, 1.125rem)',
            fontWeight: 900,
            color: '#10b981',
            letterSpacing: '0.1em',
            textShadow: '0 0 12px rgba(16, 185, 129, 0.9)'
          }}>
            PROTECT.
          </span>
          <span style={{
            padding: '0.35rem 0.75rem',
            borderRadius: '8px',
            backgroundColor: 'rgba(245, 158, 11, 0.25)',
            border: '1px solid #f59e0b',
            fontSize: 'clamp(0.8125rem, 3.5vw, 1.125rem)',
            fontWeight: 900,
            color: '#f59e0b',
            letterSpacing: '0.1em',
            textShadow: '0 0 10px rgba(245, 158, 11, 0.8)'
          }}>
            PREVENT.
          </span>
        </div>

        {/* Subtitle */}
        <p style={{
          fontSize: '0.875rem',
          color: '#cbd5e1',
          maxWidth: '580px',
          margin: '0 auto 1.25rem auto',
          lineHeight: 1.5,
          fontWeight: 500
        }}>
          Affordable AI-Based Predictive Machine Failure & Worker Safety Platform for MSMEs
        </p>

        {/* Telemetry Indicator Badges */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          color: '#e2e8f0',
          fontSize: '0.75rem',
          fontWeight: 600,
          flexWrap: 'wrap'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'rgba(15, 23, 42, 0.85)', padding: '0.35rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Cpu style={{ width: '0.95rem', height: '0.95rem', color: '#10b981' }} /> 12 Machines Monitored
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'rgba(15, 23, 42, 0.85)', padding: '0.35rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <Activity style={{ width: '0.95rem', height: '0.95rem', color: '#38bdf8' }} /> Vibration & Vision Sentry
          </span>
        </div>
      </div>

      {/* Auto-transition Footer Controls */}
      <div style={{
        position: 'relative',
        zIndex: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        width: '100%',
        maxWidth: '1200px',
        gap: '0.75rem'
      }}>
        <span style={{ fontSize: '0.8125rem', color: '#94a3b8', fontWeight: 500 }}>
          Entering Portal in <strong style={{ color: '#38bdf8' }}>{secondsRemaining}s</strong>
        </span>
        <button
          onClick={onComplete}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.55rem 1.1rem',
            backgroundColor: 'var(--color-primary, #0284c7)',
            border: '1px solid rgba(56, 189, 248, 0.6)',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '0.8125rem',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 15px rgba(2, 132, 199, 0.4)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#0369a1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-primary, #0284c7)';
          }}
        >
          Skip to Portal <ArrowRight style={{ width: '0.95rem', height: '0.95rem' }} />
        </button>
      </div>
    </div>
  );
}

