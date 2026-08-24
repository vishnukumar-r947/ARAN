import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

export default function IndustrialBackground3D() {
  const mountRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = window.innerWidth;
    const height = window.innerHeight;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 9, 26);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    currentMount.innerHTML = '';
    currentMount.appendChild(renderer.domElement);

    // Group for all industrial 3D background elements
    const factoryEnvGroup = new THREE.Group();
    scene.add(factoryEnvGroup);

    // Color definitions tailored for high contrast in both themes
    const gridColorPrimary = isDark ? 0x0284c7 : 0x0284c7;
    const gridColorSecondary = isDark ? 0x1e293b : 0x94a3b8;
    const machineWireColor = isDark ? 0x38bdf8 : 0x0369a1;
    const machineSolidColor = isDark ? 0x0f172a : 0xe2e8f0;
    const gearColor = isDark ? 0x38bdf8 : 0x475569;
    const pipeColor = isDark ? 0x10b981 : 0x0f766e;
    const amberAlertColor = isDark ? 0xf59e0b : 0xd97706;

    // 2. Isometric Factory Floor Grid (High definition)
    const floorGrid = new THREE.GridHelper(70, 48, gridColorPrimary, gridColorSecondary);
    floorGrid.position.y = -7;
    factoryEnvGroup.add(floorGrid);

    // 3. Heavy Machine Silhouettes (CNC Gantry & Workcell Columns)
    const createMachineStructure = (x, y, z, w, h, d, color) => {
      const group = new THREE.Group();
      
      // Semi-solid core
      const coreGeo = new THREE.BoxGeometry(w, h, d);
      const coreMat = new THREE.MeshBasicMaterial({
        color: machineSolidColor,
        transparent: true,
        opacity: isDark ? 0.35 : 0.45
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      group.add(core);

      // Distinct edge wireframe
      const wireGeo = new THREE.WireframeGeometry(coreGeo);
      const wireMat = new THREE.LineBasicMaterial({
        color: color,
        transparent: true,
        opacity: isDark ? 0.45 : 0.6
      });
      const wire = new THREE.LineSegments(wireGeo, wireMat);
      group.add(wire);

      group.position.set(x, y, z);
      return group;
    };

    // Left Factory Bay: CNC & Gantry Station
    const gantry1 = createMachineStructure(-22, -1.5, -12, 8, 11, 6, machineWireColor);
    factoryEnvGroup.add(gantry1);

    // Right Factory Bay: Hydraulic Press & Stamping Unit
    const gantry2 = createMachineStructure(24, 0, -10, 7, 14, 7, machineWireColor);
    factoryEnvGroup.add(gantry2);

    // Distant Workcells
    const cell3 = createMachineStructure(-14, -3.5, -24, 10, 7, 6, machineWireColor);
    factoryEnvGroup.add(cell3);

    const cell4 = createMachineStructure(16, -3.0, -22, 9, 8, 7, machineWireColor);
    factoryEnvGroup.add(cell4);

    // 4. Overhead Industrial Pipeline Matrix
    const pipeGroup = new THREE.Group();
    const pipeMat = new THREE.LineBasicMaterial({ color: pipeColor, transparent: true, opacity: isDark ? 0.5 : 0.65 });

    // Horizontal main header pipe
    const mainPipeGeo = new THREE.CylinderGeometry(0.35, 0.35, 60, 16);
    mainPipeGeo.rotateZ(Math.PI / 2);
    const mainPipe = new THREE.LineSegments(new THREE.WireframeGeometry(mainPipeGeo), pipeMat);
    mainPipe.position.set(0, 10, -16);
    pipeGroup.add(mainPipe);

    // Secondary lower distribution pipe
    const subPipe = mainPipe.clone();
    subPipe.position.set(0, 8, -20);
    pipeGroup.add(subPipe);

    factoryEnvGroup.add(pipeGroup);

    // 5. Ambient Rotating Mechanical Gears in Factory Corners
    const createBackgroundGear = (radius, thickness, teethCount, x, y, z) => {
      const gearGroup = new THREE.Group();
      const torusGeo = new THREE.TorusGeometry(radius, thickness, 8, 24);
      const wireMat = new THREE.LineBasicMaterial({
        color: gearColor,
        transparent: true,
        opacity: isDark ? 0.4 : 0.55
      });
      const torusMesh = new THREE.LineSegments(new THREE.WireframeGeometry(torusGeo), wireMat);
      gearGroup.add(torusMesh);

      // Radial spokes
      for (let s = 0; s < 6; s++) {
        const angle = (s / 6) * Math.PI * 2;
        const spokeGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
        ]);
        const spokeLine = new THREE.Line(spokeGeo, wireMat);
        gearGroup.add(spokeLine);
      }

      gearGroup.position.set(x, y, z);
      return gearGroup;
    };

    const bgGear1 = createBackgroundGear(4.5, 0.5, 16, -20, 8, -14);
    factoryEnvGroup.add(bgGear1);

    const bgGear2 = createBackgroundGear(3.2, 0.4, 12, 22, 10, -12);
    factoryEnvGroup.add(bgGear2);

    // 6. Floating Telemetry Sentry Data Particles
    const particleCount = 140;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 60;
      positions[i + 1] = (Math.random() - 0.5) * 25;
      positions[i + 2] = (Math.random() - 0.5) * 35 - 5;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.1,
      color: isDark ? 0x38bdf8 : 0x0284c7,
      transparent: true,
      opacity: isDark ? 0.7 : 0.6
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 7. AI Scanning Horizon Line
    const scanLineGeo = new THREE.PlaneGeometry(70, 0.15);
    const scanLineMat = new THREE.MeshBasicMaterial({
      color: isDark ? 0x00e5ff : 0x0284c7,
      transparent: true,
      opacity: isDark ? 0.4 : 0.35,
      side: THREE.DoubleSide
    });
    const scanLine = new THREE.Mesh(scanLineGeo, scanLineMat);
    scanLine.position.set(0, -6.9, -12);
    factoryEnvGroup.add(scanLine);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Subtle slow rotation of background gears
      bgGear1.rotation.z = elapsed * 0.15;
      bgGear2.rotation.z = -elapsed * 0.2;

      // Laser scan sweeping across shop floor
      const scanZ = -22 + ((Math.sin(elapsed * 0.7) + 1) / 2) * 30;
      scanLine.position.z = scanZ;

      // Gentle camera parallax breathing
      factoryEnvGroup.rotation.y = Math.sin(elapsed * 0.12) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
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
  }, [isDark]);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: isDark ? 0.95 : 0.85,
        transition: 'opacity 0.3s ease'
      }}
    />
  );
}

