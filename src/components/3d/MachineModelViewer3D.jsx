import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, ZoomIn, Eye, Sparkles, Layers, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function MachineModelViewer3D({ machine, onSelectComponent, selectedComponentId }) {
  const mountRef = useRef(null);
  const { isDark } = useTheme();

  const [exploded, setExploded] = useState(false);
  const [xray, setXray] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [hoveredComponent, setHoveredComponent] = useState(null);

  // Refs for Three.js object access
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const machineMeshGroupRef = useRef(null);
  const componentMeshesRef = useRef({});
  const userInteractedRef = useRef(false);

  // Live refs so render loop always has current values without deps
  const autoRotateRef = useRef(false);
  const selectedComponentIdRef = useRef(selectedComponentId);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || 600;
    const height = currentMount.clientHeight || 440;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.8, 3.2, 5.2);
    camera.lookAt(0, 0.2, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.innerHTML = '';
    currentMount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 2. Lighting Setup (Industrial Studio Environment)
    const ambientLight = new THREE.AmbientLight(isDark ? 0x94a3b8 : 0xffffff, isDark ? 0.95 : 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight1.position.set(6, 8, 5);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x0284c7, 1.4);
    dirLight2.position.set(-6, -2, -4);
    scene.add(dirLight2);

    const spotLight = new THREE.SpotLight(0x38bdf8, 1.8);
    spotLight.position.set(0, 6, 2);
    spotLight.angle = Math.PI / 4;
    spotLight.penumbra = 0.5;
    scene.add(spotLight);

    // 3. Grid Platform Floor
    const gridHelper = new THREE.GridHelper(8.5, 18, isDark ? 0x334155 : 0x0284c7, isDark ? 0x1e293b : 0xe2e8f0);
    gridHelper.position.y = -1.25;
    scene.add(gridHelper);

    // 4. Construct Industrial Machine 3D Model based on specific machine type
    const machineGroup = new THREE.Group();
    machineMeshGroupRef.current = machineGroup;
    scene.add(machineGroup);

    // Materials Palette
    const steelMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x475569 : 0x64748b,
      metalness: 0.85,
      roughness: 0.25
    });

    const chromeMaterial = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.1
    });

    const castIronMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x1e293b : 0x334155,
      metalness: 0.65,
      roughness: 0.45
    });

    const alertPulseMaterial = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xd97706,
      emissiveIntensity: 0.8,
      metalness: 0.5,
      roughness: 0.2
    });

    const criticalPulseMaterial = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      emissive: 0xdc2626,
      emissiveIntensity: 1.0,
      metalness: 0.5,
      roughness: 0.2
    });

    const healthyAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0x059669,
      metalness: 0.7,
      roughness: 0.3
    });

    const compMap = {};
    (machine.components || []).forEach(c => {
      compMap[c.id] = c;
    });

    const getComponentMaterial = (comp) => {
      if (!comp) return steelMaterial;
      if (comp.status === 'Critical') return criticalPulseMaterial;
      if (comp.status === 'Warning') return alertPulseMaterial;
      return healthyAccentMaterial;
    };

    componentMeshesRef.current = {};
    const modelType = machine.model3dType || (
      machine.id?.startsWith('PRS') ? 'press' :
      machine.id?.startsWith('PMP') ? 'pump' :
      machine.id?.startsWith('CNV') ? 'conveyor' :
      machine.id?.startsWith('ROB') ? 'robot' :
      machine.id?.startsWith('CMP') ? 'compressor' :
      machine.id?.startsWith('MTR') || machine.id?.startsWith('FAN') || machine.id?.startsWith('GEN') ? 'motor' : 'cnc'
    );

    let impellerGroup = null;

    // =========================================================================
    // MODEL TYPE 1: CNC MILLING & TURNING CENTER (cnc, lathe, extruder)
    // =========================================================================
    if (modelType === 'cnc' || modelType === 'lathe') {
      // Base Bed Casting
      const baseGeo = new THREE.BoxGeometry(3.6, 0.45, 2.4);
      const baseMesh = new THREE.Mesh(baseGeo, castIronMaterial);
      baseMesh.position.set(0, -1.0, 0);
      machineGroup.add(baseMesh);

      // Dual Gantry Columns
      const colGeo = new THREE.BoxGeometry(0.45, 2.0, 0.6);
      const col1 = new THREE.Mesh(colGeo, castIronMaterial);
      col1.position.set(-1.3, 0.1, -0.4);
      machineGroup.add(col1);
      const col2 = new THREE.Mesh(colGeo, castIronMaterial);
      col2.position.set(1.3, 0.1, -0.4);
      machineGroup.add(col2);

      // Crossbeam Bridge
      const bridgeGeo = new THREE.BoxGeometry(3.0, 0.45, 0.65);
      const bridge = new THREE.Mesh(bridgeGeo, castIronMaterial);
      bridge.position.set(0, 0.9, -0.4);
      machineGroup.add(bridge);

      // Spindle Carriage (comp-bearing & comp-motor)
      const spindleHeadGeo = new THREE.CylinderGeometry(0.35, 0.35, 1.2, 32);
      const spindleMat = getComponentMaterial(compMap['comp-bearing']);
      const spindleHead = new THREE.Mesh(spindleHeadGeo, spindleMat);
      spindleHead.position.set(0, 0.3, 0.1);
      spindleHead.userData = { componentId: 'comp-bearing', name: 'Precision CNC Spindle Bearing' };
      machineGroup.add(spindleHead);
      componentMeshesRef.current['comp-bearing'] = spindleHead;

      // Tool Spindle Chuck & Milling Tool
      const chuckGeo = new THREE.CylinderGeometry(0.18, 0.12, 0.4, 24);
      const chuckMesh = new THREE.Mesh(chuckGeo, chromeMaterial);
      chuckMesh.position.set(0, -0.7, 0.1);
      machineGroup.add(chuckMesh);

      // Drive Motor Unit (comp-motor)
      const motorGeo = new THREE.BoxGeometry(0.7, 0.7, 0.8);
      const motorMat = getComponentMaterial(compMap['comp-motor']);
      const motorMesh = new THREE.Mesh(motorGeo, motorMat);
      motorMesh.position.set(0, 1.3, -0.2);
      motorMesh.userData = { componentId: 'comp-motor', name: 'Direct Spindle Drive Motor' };
      machineGroup.add(motorMesh);
      componentMeshesRef.current['comp-motor'] = motorMesh;

      // Worktable with T-Slots & Workpiece (comp-shaft / ball screw)
      const tableGeo = new THREE.BoxGeometry(2.0, 0.2, 1.2);
      const tableMat = getComponentMaterial(compMap['comp-shaft']);
      const tableMesh = new THREE.Mesh(tableGeo, tableMat);
      tableMesh.position.set(0, -0.65, 0.3);
      tableMesh.userData = { componentId: 'comp-shaft', name: 'X-Y Axis Precision Ball Screw & Table' };
      machineGroup.add(tableMesh);
      componentMeshesRef.current['comp-shaft'] = tableMesh;

      // 12-Station Tool Turret / Changer (comp-gearbox)
      const turretGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.3, 24);
      turretGeo.rotateZ(Math.PI / 2);
      const turretMat = getComponentMaterial(compMap['comp-gearbox']);
      const turretMesh = new THREE.Mesh(turretGeo, turretMat);
      turretMesh.position.set(-1.1, 0.4, 0.2);
      turretMesh.userData = { componentId: 'comp-gearbox', name: 'Automatic Tool Changer Turret' };
      machineGroup.add(turretMesh);
      componentMeshesRef.current['comp-gearbox'] = turretMesh;

      // Cooling Fan / Heat Exchanger (comp-fan)
      const fanGeo = new THREE.BoxGeometry(0.5, 0.6, 0.35);
      const fanMat = getComponentMaterial(compMap['comp-fan']);
      const fanMesh = new THREE.Mesh(fanGeo, fanMat);
      fanMesh.position.set(1.4, 0.6, -0.2);
      fanMesh.userData = { componentId: 'comp-fan', name: 'Cabinet Heat Exchanger & Coolant Chiller' };
      machineGroup.add(fanMesh);
      componentMeshesRef.current['comp-fan'] = fanMesh;

      // CNC Controller / VFD Panel (comp-electrical)
      const panelGeo = new THREE.BoxGeometry(0.6, 0.8, 0.3);
      const panelMat = getComponentMaterial(compMap['comp-electrical']);
      const panelMesh = new THREE.Mesh(panelGeo, panelMat);
      panelMesh.position.set(1.5, -0.3, 0.5);
      panelMesh.userData = { componentId: 'comp-electrical', name: 'CNC Controller Panel & Inverter' };
      machineGroup.add(panelMesh);
      componentMeshesRef.current['comp-electrical'] = panelMesh;
    }

    // =========================================================================
    // MODEL TYPE 2: HYDRAULIC STAMPING PRESS (press, PRS-05, INJ-11)
    // =========================================================================
    else if (modelType === 'press') {
      // Bolster Bed Base
      const bedGeo = new THREE.BoxGeometry(3.0, 0.5, 2.2);
      const bedMesh = new THREE.Mesh(bedGeo, castIronMaterial);
      bedMesh.position.set(0, -1.0, 0);
      machineGroup.add(bedMesh);

      // 4 Heavy Cylindrical Chrome Columns / Tie Rods
      const colGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.4, 24);
      const col1 = new THREE.Mesh(colGeo, chromeMaterial);
      col1.position.set(-1.0, 0.2, 0.7);
      machineGroup.add(col1);
      const col2 = new THREE.Mesh(colGeo, chromeMaterial);
      col2.position.set(1.0, 0.2, 0.7);
      machineGroup.add(col2);
      const col3 = new THREE.Mesh(colGeo, chromeMaterial);
      col3.position.set(-1.0, 0.2, -0.7);
      machineGroup.add(col3);
      const col4 = new THREE.Mesh(colGeo, chromeMaterial);
      col4.position.set(1.0, 0.2, -0.7);
      machineGroup.add(col4);

      // Top Hydraulic Crown Head
      const crownGeo = new THREE.BoxGeometry(2.8, 0.6, 2.0);
      const crownMesh = new THREE.Mesh(crownGeo, castIronMaterial);
      crownMesh.position.set(0, 1.4, 0);
      machineGroup.add(crownMesh);

      // Main Hydraulic Cylinder & Ram (comp-shaft)
      const cylGeo = new THREE.CylinderGeometry(0.45, 0.45, 1.0, 32);
      const cylMat = getComponentMaterial(compMap['comp-shaft']);
      const cylMesh = new THREE.Mesh(cylGeo, cylMat);
      cylMesh.position.set(0, 0.8, 0);
      cylMesh.userData = { componentId: 'comp-shaft', name: 'Main Hydraulic Ram Cylinder' };
      machineGroup.add(cylMesh);
      componentMeshesRef.current['comp-shaft'] = cylMesh;

      // Moving Slide Platen / Guide Bushings (comp-bearing)
      const slideGeo = new THREE.BoxGeometry(2.2, 0.35, 1.6);
      const slideMat = getComponentMaterial(compMap['comp-bearing']);
      const slideMesh = new THREE.Mesh(slideGeo, slideMat);
      slideMesh.position.set(0, 0.1, 0);
      slideMesh.userData = { componentId: 'comp-bearing', name: 'Main Ram Guide Bushings & Platen' };
      machineGroup.add(slideMesh);
      componentMeshesRef.current['comp-bearing'] = slideMesh;

      // Hydraulic Pump Motor (comp-motor)
      const pumpMotorGeo = new THREE.CylinderGeometry(0.4, 0.4, 1.1, 24);
      pumpMotorGeo.rotateZ(Math.PI / 2);
      const pumpMotorMat = getComponentMaterial(compMap['comp-motor']);
      const pumpMotor = new THREE.Mesh(pumpMotorGeo, pumpMotorMat);
      pumpMotor.position.set(1.4, 1.4, 0.5);
      pumpMotor.userData = { componentId: 'comp-motor', name: '45kW Hydraulic Power Pack Motor' };
      machineGroup.add(pumpMotor);
      componentMeshesRef.current['comp-motor'] = pumpMotor;

      // Hydraulic Valve Manifold Block (comp-gearbox)
      const manifoldGeo = new THREE.BoxGeometry(0.7, 0.6, 0.6);
      const manifoldMat = getComponentMaterial(compMap['comp-gearbox']);
      const manifoldMesh = new THREE.Mesh(manifoldGeo, manifoldMat);
      manifoldMesh.position.set(-1.3, 1.2, 0);
      manifoldMesh.userData = { componentId: 'comp-gearbox', name: 'Proportional Valve Manifold Block' };
      machineGroup.add(manifoldMesh);
      componentMeshesRef.current['comp-gearbox'] = manifoldMesh;

      // Hydraulic Oil Chiller Fan (comp-fan)
      const chillerGeo = new THREE.BoxGeometry(0.6, 0.6, 0.4);
      const chillerMat = getComponentMaterial(compMap['comp-fan']);
      const chillerMesh = new THREE.Mesh(chillerGeo, chillerMat);
      chillerMesh.position.set(1.4, 0.4, -0.6);
      chillerMesh.userData = { componentId: 'comp-fan', name: 'Hydraulic Oil Chiller & Radiator' };
      machineGroup.add(chillerMesh);
      componentMeshesRef.current['comp-fan'] = chillerMesh;

      // Safety Light Curtain & PLC (comp-electrical)
      const safetyGeo = new THREE.BoxGeometry(0.15, 1.6, 0.15);
      const safetyMat = getComponentMaterial(compMap['comp-electrical']);
      const safety1 = new THREE.Mesh(safetyGeo, safetyMat);
      safety1.position.set(-1.2, 0.1, 1.0);
      safety1.userData = { componentId: 'comp-electrical', name: 'Safety Light Curtain & PLC Interlock' };
      machineGroup.add(safety1);
      const safety2 = new THREE.Mesh(safetyGeo, safetyMat);
      safety2.position.set(1.2, 0.1, 1.0);
      machineGroup.add(safety2);
      componentMeshesRef.current['comp-electrical'] = safety1;
    }

    // =========================================================================
    // MODEL TYPE 3: CENTRIFUGAL SLURRY PUMP (pump, PMP-03)
    // =========================================================================
    else if (modelType === 'pump') {
      // Pump Skid Bedplate
      const skidGeo = new THREE.BoxGeometry(3.8, 0.35, 1.8);
      const skidMesh = new THREE.Mesh(skidGeo, castIronMaterial);
      skidMesh.position.set(0, -1.0, 0);
      machineGroup.add(skidMesh);

      // Spiral Volute Pump Casing (comp-shaft)
      const voluteGeo = new THREE.TorusGeometry(0.8, 0.4, 24, 40);
      voluteGeo.rotateY(Math.PI / 2);
      const voluteMat = getComponentMaterial(compMap['comp-shaft']);
      const voluteMesh = new THREE.Mesh(voluteGeo, voluteMat);
      voluteMesh.position.set(1.2, -0.1, 0);
      voluteMesh.userData = { componentId: 'comp-shaft', name: 'Spiral Volute Casing & Impeller' };
      machineGroup.add(voluteMesh);
      componentMeshesRef.current['comp-shaft'] = voluteMesh;

      // Pump Suction Flange (Front) & Discharge Nozzle (Top)
      const suctionGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.6, 24);
      suctionGeo.rotateZ(Math.PI / 2);
      const suctionMesh = new THREE.Mesh(suctionGeo, castIronMaterial);
      suctionMesh.position.set(1.8, -0.1, 0);
      machineGroup.add(suctionMesh);

      const dischargeGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.8, 24);
      const dischargeMesh = new THREE.Mesh(dischargeGeo, castIronMaterial);
      dischargeMesh.position.set(1.2, 0.8, 0);
      machineGroup.add(dischargeMesh);

      // Heavy Thrust Bearing Bracket Assembly (comp-bearing)
      const thrustGeo = new THREE.BoxGeometry(0.8, 0.7, 0.8);
      const thrustMat = getComponentMaterial(compMap['comp-bearing']);
      const thrustMesh = new THREE.Mesh(thrustGeo, thrustMat);
      thrustMesh.position.set(0.3, -0.1, 0);
      thrustMesh.userData = { componentId: 'comp-bearing', name: 'Axial Thrust Bearing Assembly' };
      machineGroup.add(thrustMesh);
      componentMeshesRef.current['comp-bearing'] = thrustMesh;

      // Flexible Shaft Coupling (comp-gearbox)
      const couplingGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.45, 24);
      couplingGeo.rotateZ(Math.PI / 2);
      const couplingMat = getComponentMaterial(compMap['comp-gearbox']);
      const couplingMesh = new THREE.Mesh(couplingGeo, couplingMat);
      couplingMesh.position.set(-0.35, -0.1, 0);
      couplingMesh.userData = { componentId: 'comp-gearbox', name: 'Direct Flexible Shaft Coupling' };
      machineGroup.add(couplingMesh);
      componentMeshesRef.current['comp-gearbox'] = couplingMesh;

      // Drive Electric Motor (comp-motor)
      const motorGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.6, 32);
      motorGeo.rotateZ(Math.PI / 2);
      const motorMat = getComponentMaterial(compMap['comp-motor']);
      const motorMesh = new THREE.Mesh(motorGeo, motorMat);
      motorMesh.position.set(-1.4, -0.1, 0);
      motorMesh.userData = { componentId: 'comp-motor', name: 'Electric Drive Motor' };
      machineGroup.add(motorMesh);
      componentMeshesRef.current['comp-motor'] = motorMesh;

      // Mechanical Seal Flush Cooler (comp-fan)
      const sealCoolerGeo = new THREE.BoxGeometry(0.4, 0.5, 0.35);
      const sealCoolerMat = getComponentMaterial(compMap['comp-fan']);
      const sealCooler = new THREE.Mesh(sealCoolerGeo, sealCoolerMat);
      sealCooler.position.set(0.7, 0.5, 0.4);
      sealCooler.userData = { componentId: 'comp-fan', name: 'Mechanical Seal Flush Cooler' };
      machineGroup.add(sealCooler);
      componentMeshesRef.current['comp-fan'] = sealCooler;

      // Control Panel & VFD (comp-electrical)
      const vfdGeo = new THREE.BoxGeometry(0.5, 0.7, 0.3);
      const vfdMat = getComponentMaterial(compMap['comp-electrical']);
      const vfdMesh = new THREE.Mesh(vfdGeo, vfdMat);
      vfdMesh.position.set(-1.4, 0.8, 0);
      vfdMesh.userData = { componentId: 'comp-electrical', name: 'Control Panel & VFD Inverter' };
      machineGroup.add(vfdMesh);
      componentMeshesRef.current['comp-electrical'] = vfdMesh;
    }

    // =========================================================================
    // MODEL TYPE 4: CONVEYOR SYSTEM (conveyor, CNV-10)
    // =========================================================================
    else if (modelType === 'conveyor') {
      // Long Conveyor Channel Bed Frame
      const frameGeo = new THREE.BoxGeometry(4.6, 0.25, 1.4);
      const frameMesh = new THREE.Mesh(frameGeo, castIronMaterial);
      frameMesh.position.set(0, -0.4, 0);
      machineGroup.add(frameMesh);

      // Support Pedestal Legs
      const legGeo = new THREE.BoxGeometry(0.2, 0.9, 1.2);
      const leg1 = new THREE.Mesh(legGeo, steelMaterial);
      leg1.position.set(-1.8, -0.9, 0);
      machineGroup.add(leg1);
      const leg2 = new THREE.Mesh(legGeo, steelMaterial);
      leg2.position.set(1.8, -0.9, 0);
      machineGroup.add(leg2);

      // Tail Pulley Return Bearings (comp-bearing)
      const tailPulleyGeo = new THREE.CylinderGeometry(0.35, 0.35, 1.3, 24);
      tailPulleyGeo.rotateX(Math.PI / 2);
      const tailMat = getComponentMaterial(compMap['comp-bearing']);
      const tailPulley = new THREE.Mesh(tailPulleyGeo, tailMat);
      tailPulley.position.set(-2.1, -0.4, 0);
      tailPulley.userData = { componentId: 'comp-bearing', name: 'Tail Pulley & Pillow Block Bearings' };
      machineGroup.add(tailPulley);
      componentMeshesRef.current['comp-bearing'] = tailPulley;

      // Drive Head Sprocket Shaft (comp-shaft)
      const headPulleyGeo = new THREE.CylinderGeometry(0.38, 0.38, 1.3, 24);
      headPulleyGeo.rotateX(Math.PI / 2);
      const headMat = getComponentMaterial(compMap['comp-shaft']);
      const headPulley = new THREE.Mesh(headPulleyGeo, headMat);
      headPulley.position.set(2.1, -0.4, 0);
      headPulley.userData = { componentId: 'comp-shaft', name: 'Drive Head Pulley & Sprockets' };
      machineGroup.add(headPulley);
      componentMeshesRef.current['comp-shaft'] = headPulley;

      // Conveyor Slat / Belt Surface
      const beltGeo = new THREE.BoxGeometry(4.0, 0.08, 1.2);
      const beltMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.8, roughness: 0.3 });
      const beltMesh = new THREE.Mesh(beltGeo, beltMat);
      beltMesh.position.set(0, -0.22, 0);
      machineGroup.add(beltMesh);

      // Geared Helical Motor (comp-motor)
      const convMotorGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.9, 24);
      convMotorGeo.rotateZ(Math.PI / 2);
      const convMotorMat = getComponentMaterial(compMap['comp-motor']);
      const convMotor = new THREE.Mesh(convMotorGeo, convMotorMat);
      convMotor.position.set(2.4, -0.4, 0.9);
      convMotor.userData = { componentId: 'comp-motor', name: 'Geared Helical Drive Motor' };
      machineGroup.add(convMotor);
      componentMeshesRef.current['comp-motor'] = convMotor;

      // Worm Reduction Gearbox (comp-gearbox)
      const wormGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
      const wormMat = getComponentMaterial(compMap['comp-gearbox']);
      const wormMesh = new THREE.Mesh(wormGeo, wormMat);
      wormMesh.position.set(2.1, -0.4, 0.6);
      wormMesh.userData = { componentId: 'comp-gearbox', name: 'Worm Reduction Gearbox Unit' };
      machineGroup.add(wormMesh);
      componentMeshesRef.current['comp-gearbox'] = wormMesh;

      // Motor Cooling Shroud (comp-fan)
      const fanGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.3, 24);
      fanGeo.rotateZ(Math.PI / 2);
      const fanMat = getComponentMaterial(compMap['comp-fan']);
      const fanMesh = new THREE.Mesh(fanGeo, fanMat);
      fanMesh.position.set(2.9, -0.4, 0.9);
      fanMesh.userData = { componentId: 'comp-fan', name: 'Motor Cooling Shroud & Fan' };
      machineGroup.add(fanMesh);
      componentMeshesRef.current['comp-fan'] = fanMesh;

      // Emergency Pull-Cord Switches (comp-electrical)
      const pullCordGeo = new THREE.CylinderGeometry(0.04, 0.04, 4.4, 16);
      pullCordGeo.rotateZ(Math.PI / 2);
      const pullMat = getComponentMaterial(compMap['comp-electrical']);
      const pullCord = new THREE.Mesh(pullCordGeo, pullMat);
      pullCord.position.set(0, -0.05, 0.7);
      pullCord.userData = { componentId: 'comp-electrical', name: 'Emergency Pull-Cord Safety Switch Stations' };
      machineGroup.add(pullCord);
      componentMeshesRef.current['comp-electrical'] = pullCord;
    }

    // =========================================================================
    // MODEL TYPE 5: 6-AXIS INDUSTRIAL ROBOTIC ARM (robot, ROB-06)
    // =========================================================================
    else if (modelType === 'robot') {
      // Base Pedestal
      const basePedGeo = new THREE.CylinderGeometry(0.9, 1.0, 0.5, 32);
      const basePed = new THREE.Mesh(basePedGeo, castIronMaterial);
      basePed.position.set(0, -1.0, 0);
      machineGroup.add(basePed);

      // Rotating Carousel (Axis 1 - comp-bearing)
      const carouselGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.4, 32);
      const carouselMat = getComponentMaterial(compMap['comp-bearing']);
      const carousel = new THREE.Mesh(carouselGeo, carouselMat);
      carousel.position.set(0, -0.55, 0);
      carousel.userData = { componentId: 'comp-bearing', name: 'Axis J1-J3 Harmonic Bearings & Carousel' };
      machineGroup.add(carousel);
      componentMeshesRef.current['comp-bearing'] = carousel;

      // Lower Arm (Axis 2 - comp-motor)
      const lowerArmGeo = new THREE.BoxGeometry(0.4, 1.6, 0.45);
      const lowerArmMat = getComponentMaterial(compMap['comp-motor']);
      const lowerArm = new THREE.Mesh(lowerArmGeo, lowerArmMat);
      lowerArm.position.set(0, 0.3, 0.1);
      lowerArm.rotation.z = -0.25;
      lowerArm.userData = { componentId: 'comp-motor', name: 'AC Synchronous Servomotors' };
      machineGroup.add(lowerArm);
      componentMeshesRef.current['comp-motor'] = lowerArm;

      // Upper Arm Elbow & Forearm (Axis 3-4 - comp-gearbox)
      const elbowGeo = new THREE.SphereGeometry(0.35, 24, 24);
      const elbowMat = getComponentMaterial(compMap['comp-gearbox']);
      const elbow = new THREE.Mesh(elbowGeo, elbowMat);
      elbow.position.set(0.35, 1.1, 0.1);
      elbow.userData = { componentId: 'comp-gearbox', name: 'RV Reduction Gears (Axis 4-6)' };
      machineGroup.add(elbow);
      componentMeshesRef.current['comp-gearbox'] = elbow;

      const forearmGeo = new THREE.BoxGeometry(1.4, 0.3, 0.35);
      const forearm = new THREE.Mesh(forearmGeo, steelMaterial);
      forearm.position.set(1.0, 1.2, 0.1);
      forearm.rotation.z = 0.2;
      machineGroup.add(forearm);

      // End-Effector Welding Torch / Gripper (comp-shaft)
      const torchGeo = new THREE.CylinderGeometry(0.12, 0.08, 0.7, 24);
      torchGeo.rotateZ(Math.PI / 3);
      const torchMat = getComponentMaterial(compMap['comp-shaft']);
      const torch = new THREE.Mesh(torchGeo, torchMat);
      torch.position.set(1.8, 1.45, 0.1);
      torch.userData = { componentId: 'comp-shaft', name: 'End-Effector Precision Welding Torch' };
      machineGroup.add(torch);
      componentMeshesRef.current['comp-shaft'] = torch;

      // Controller Cabinet Cooler (comp-fan)
      const cabinetGeo = new THREE.BoxGeometry(0.6, 0.8, 0.4);
      const cabinetMat = getComponentMaterial(compMap['comp-fan']);
      const cabinet = new THREE.Mesh(cabinetGeo, cabinetMat);
      cabinet.position.set(-1.4, -0.6, -0.6);
      cabinet.userData = { componentId: 'comp-fan', name: 'Controller Cabinet Air Conditioner' };
      machineGroup.add(cabinet);
      componentMeshesRef.current['comp-fan'] = cabinet;

      // Teach Pendant & Safety Bus (comp-electrical)
      const pendantGeo = new THREE.BoxGeometry(0.35, 0.5, 0.15);
      const pendantMat = getComponentMaterial(compMap['comp-electrical']);
      const pendant = new THREE.Mesh(pendantGeo, pendantMat);
      pendant.position.set(-1.4, 0.1, -0.4);
      pendant.userData = { componentId: 'comp-electrical', name: 'Teach Pendant & Safety Bus Controller' };
      machineGroup.add(pendant);
      componentMeshesRef.current['comp-electrical'] = pendant;
    }

    // =========================================================================
    // MODEL TYPE 6: SCREW COMPRESSOR (compressor, CMP-04)
    // =========================================================================
    else if (modelType === 'compressor') {
      // Skid Base
      const skidGeo = new THREE.BoxGeometry(4.0, 0.35, 1.8);
      const skidMesh = new THREE.Mesh(skidGeo, castIronMaterial);
      skidMesh.position.set(0, -1.0, 0);
      machineGroup.add(skidMesh);

      // Main Compressor Barrel (comp-motor)
      const barrelGeo = new THREE.CylinderGeometry(0.82, 0.82, 2.4, 32);
      barrelGeo.rotateZ(Math.PI / 2);
      const barrelMat = getComponentMaterial(compMap['comp-motor']);
      const barrelMesh = new THREE.Mesh(barrelGeo, barrelMat);
      barrelMesh.position.set(-0.4, 0, 0);
      barrelMesh.userData = { componentId: 'comp-motor', name: 'Twin Screw Compressor Element' };
      machineGroup.add(barrelMesh);
      componentMeshesRef.current['comp-motor'] = barrelMesh;

      // Intercooler / Air Cooler fins
      for (let f = 0; f < 7; f++) {
        const finGeo = new THREE.TorusGeometry(0.84, 0.02, 6, 32);
        finGeo.rotateY(Math.PI / 2);
        const fin = new THREE.Mesh(finGeo, steelMaterial);
        fin.position.set(-1.0 + f * 0.28, 0, 0);
        machineGroup.add(fin);
      }

      // Inlet Filter / Valve (comp-bearing)
      const inletGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.7, 32);
      inletGeo.rotateZ(Math.PI / 2);
      const inletMat = getComponentMaterial(compMap['comp-bearing']);
      const inletMesh = new THREE.Mesh(inletGeo, inletMat);
      inletMesh.position.set(-1.9, 0, 0);
      inletMesh.userData = { componentId: 'comp-bearing', name: 'Inlet Air Valve & Filter Assembly' };
      machineGroup.add(inletMesh);
      componentMeshesRef.current['comp-bearing'] = inletMesh;

      // Discharge Check Valve (comp-shaft)
      const dischargeGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.9, 24);
      const dischargeMat = getComponentMaterial(compMap['comp-shaft']);
      const dischargeMesh = new THREE.Mesh(dischargeGeo, dischargeMat);
      dischargeMesh.position.set(0.6, 0.9, 0);
      dischargeMesh.userData = { componentId: 'comp-shaft', name: 'Discharge Check Valve & Separator' };
      machineGroup.add(dischargeMesh);
      componentMeshesRef.current['comp-shaft'] = dischargeMesh;

      // Direct drive motor (comp-gearbox)
      const driveGeo = new THREE.CylinderGeometry(0.65, 0.65, 1.4, 32);
      driveGeo.rotateZ(Math.PI / 2);
      const driveMat = getComponentMaterial(compMap['comp-gearbox']);
      const driveMesh = new THREE.Mesh(driveGeo, driveMat);
      driveMesh.position.set(1.7, 0, 0);
      driveMesh.userData = { componentId: 'comp-gearbox', name: 'Direct Drive Motor & Coupling' };
      machineGroup.add(driveMesh);
      componentMeshesRef.current['comp-gearbox'] = driveMesh;

      // Air Receiver Tank (comp-fan)
      const tankGeo = new THREE.CylinderGeometry(0.55, 0.55, 1.8, 32);
      const tankMat = getComponentMaterial(compMap['comp-fan']);
      const tankMesh = new THREE.Mesh(tankGeo, tankMat);
      tankMesh.position.set(-0.4, -0.2, -1.2);
      tankMesh.userData = { componentId: 'comp-fan', name: 'Pressurized Air Receiver Tank' };
      machineGroup.add(tankMesh);
      componentMeshesRef.current['comp-fan'] = tankMesh;

      // Control Panel (comp-electrical)
      const panelGeo = new THREE.BoxGeometry(0.55, 0.75, 0.28);
      const panelMat = getComponentMaterial(compMap['comp-electrical']);
      const panelMesh = new THREE.Mesh(panelGeo, panelMat);
      panelMesh.position.set(1.6, 0.9, 0.3);
      panelMesh.userData = { componentId: 'comp-electrical', name: 'Compressor Control Panel & VFD' };
      machineGroup.add(panelMesh);
      componentMeshesRef.current['comp-electrical'] = panelMesh;
    }

    // =========================================================================
    // MODEL TYPE 7: INDUSTRIAL MOTOR & GENERATOR (motor, MTR-02, FAN-08, GEN-12)
    // =========================================================================
    else {
      // Base Bed Casting
      const baseGeo = new THREE.BoxGeometry(3.4, 0.4, 2.0);
      const baseMesh = new THREE.Mesh(baseGeo, castIronMaterial);
      baseMesh.position.set(0, -1.0, 0);
      machineGroup.add(baseMesh);

      // Stator Housing (comp-motor)
      const statorGeo = new THREE.CylinderGeometry(0.85, 0.85, 2.0, 32);
      statorGeo.rotateZ(Math.PI / 2);
      const statorMat = getComponentMaterial(compMap['comp-motor']);
      const statorMesh = new THREE.Mesh(statorGeo, statorMat);
      statorMesh.position.set(-0.2, 0, 0);
      statorMesh.userData = { componentId: 'comp-motor', name: 'Heavy Duty Induction Stator Windings' };
      machineGroup.add(statorMesh);
      componentMeshesRef.current['comp-motor'] = statorMesh;

      // Radial Cooling Ribs
      for (let r = 0; r < 8; r++) {
        const ribGeo = new THREE.TorusGeometry(0.88, 0.025, 8, 32);
        ribGeo.rotateY(Math.PI / 2);
        const ribMesh = new THREE.Mesh(ribGeo, steelMaterial);
        ribMesh.position.set(-0.9 + r * 0.24, 0, 0);
        statorMesh.add(ribMesh);
      }

      // Drive Shaft (comp-shaft)
      const shaftGeo = new THREE.CylinderGeometry(0.2, 0.2, 3.6, 32);
      shaftGeo.rotateZ(Math.PI / 2);
      const shaftMat = getComponentMaterial(compMap['comp-shaft']);
      const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
      shaftMesh.position.set(0.4, 0, 0);
      shaftMesh.userData = { componentId: 'comp-shaft', name: 'Precision Rotor Shaft & Keyway' };
      machineGroup.add(shaftMesh);
      componentMeshesRef.current['comp-shaft'] = shaftMesh;

      // Drive End Spindle Bearings (comp-bearing)
      const bearingGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 32);
      bearingGeo.rotateZ(Math.PI / 2);
      const bearingMat = getComponentMaterial(compMap['comp-bearing']);
      const bearingMesh = new THREE.Mesh(bearingGeo, bearingMat);
      bearingMesh.position.set(1.0, 0, 0);
      bearingMesh.userData = { componentId: 'comp-bearing', name: 'Drive End Precision Bearing' };
      machineGroup.add(bearingMesh);
      componentMeshesRef.current['comp-bearing'] = bearingMesh;

      // Rear Cooling Fan Assembly (comp-fan)
      const fanCowlGeo = new THREE.CylinderGeometry(0.78, 0.78, 0.55, 32);
      fanCowlGeo.rotateZ(Math.PI / 2);
      const fanMat = getComponentMaterial(compMap['comp-fan']);
      const fanMesh = new THREE.Mesh(fanCowlGeo, fanMat);
      fanMesh.position.set(-1.5, 0, 0);
      fanMesh.userData = { componentId: 'comp-fan', name: 'External Cowl Cooling Fan' };
      machineGroup.add(fanMesh);
      componentMeshesRef.current['comp-fan'] = fanMesh;

      // Rotating Impeller Blades inside Fan Cowl
      impellerGroup = new THREE.Group();
      for (let b = 0; b < 6; b++) {
        const bladeGeo = new THREE.BoxGeometry(0.04, 0.5, 0.14);
        const bladeMesh = new THREE.Mesh(bladeGeo, steelMaterial);
        bladeMesh.rotation.x = (b * Math.PI) / 3;
        impellerGroup.add(bladeMesh);
      }
      impellerGroup.position.set(-1.5, 0, 0);
      machineGroup.add(impellerGroup);

      // Helical Reduction Gearbox (comp-gearbox)
      const gearboxGeo = new THREE.BoxGeometry(1.0, 1.2, 1.2);
      const gearboxMat = getComponentMaterial(compMap['comp-gearbox']);
      const gearboxMesh = new THREE.Mesh(gearboxGeo, gearboxMat);
      gearboxMesh.position.set(1.6, 0, 0);
      gearboxMesh.userData = { componentId: 'comp-gearbox', name: 'Helical Reduction Gearbox' };
      machineGroup.add(gearboxMesh);
      componentMeshesRef.current['comp-gearbox'] = gearboxMesh;

      // Electrical Terminal Box (comp-electrical)
      const termGeo = new THREE.BoxGeometry(0.7, 0.55, 0.55);
      const termMat = getComponentMaterial(compMap['comp-electrical']);
      const termMesh = new THREE.Mesh(termGeo, termMat);
      termMesh.position.set(-0.2, 1.05, 0);
      termMesh.userData = { componentId: 'comp-electrical', name: 'Motor Terminal & VFD Inverter Box' };
      machineGroup.add(termMesh);
      componentMeshesRef.current['comp-electrical'] = termMesh;
    }

    // 5. 3D Glowing Alert Beacon Pin if Warning/Critical
    const issues = machine.detectedIssues || [];
    if (issues.length > 0) {
      const pinGeo = new THREE.ConeGeometry(0.18, 0.45, 16);
      pinGeo.rotateX(Math.PI);
      const pinMat = new THREE.MeshBasicMaterial({ color: issues[0].severity === 'Critical' ? 0xef4444 : 0xf59e0b });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.set(0.6, 1.1, 0);
      machineGroup.add(pinMesh);

      // Light beam
      const beamGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.2, 16);
      const beamMat = new THREE.MeshBasicMaterial({ color: issues[0].severity === 'Critical' ? 0xef4444 : 0xf59e0b, transparent: true, opacity: 0.65 });
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamMesh.position.set(0.6, 0.5, 0);
      machineGroup.add(beamMesh);
    }

    // 6. Interactive Raycaster (Component Selection & Hover)
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerDown = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(machineGroup.children, true);

      if (intersects.length > 0) {
        let hitObj = intersects[0].object;
        while (hitObj && !hitObj.userData?.componentId && hitObj.parent !== machineGroup) {
          hitObj = hitObj.parent;
        }

        if (hitObj?.userData?.componentId && onSelectComponent) {
          onSelectComponent(hitObj.userData.componentId);
        }
      }
    };

    const handlePointerMove = (event) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(machineGroup.children, true);

      if (intersects.length > 0) {
        let hitObj = intersects[0].object;
        while (hitObj && !hitObj.userData?.componentId && hitObj.parent !== machineGroup) {
          hitObj = hitObj.parent;
        }
        if (hitObj?.userData?.name) {
          setHoveredComponent(hitObj.userData.name);
          renderer.domElement.style.cursor = 'pointer';
          return;
        }
      }
      setHoveredComponent(null);
      renderer.domElement.style.cursor = 'default';
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    // 7. Full 360° Interactive Orbit Drag & Zoom
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      userInteractedRef.current = true;
      // Disable auto-rotate on drag (via ref, won't rebuild scene)
      autoRotateRef.current = false;
      setAutoRotate(false);
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      machineGroup.rotation.y += deltaX * 0.009;
      machineGroup.rotation.x = Math.max(-0.8, Math.min(0.8, machineGroup.rotation.x + deltaY * 0.009));

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = Math.max(3.0, Math.min(11.0, camera.position.z + e.deltaY * 0.005));
    };

    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: false });

    // 8. Animation Render Loop
    let animationId;
    let clock = new THREE.Clock();

    const renderLoop = () => {
      animationId = requestAnimationFrame(renderLoop);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Use refs so no stale closure — never causes scene rebuild
      if (autoRotateRef.current && !isDragging) {
        machineGroup.rotation.y += 0.005;
      }

      // Spinning impeller if present
      if (impellerGroup) {
        impellerGroup.rotation.x += 0.12;
      }

      // Pulsing selected component — reads live ref, no dep
      const activeSel = selectedComponentIdRef.current;
      if (activeSel && componentMeshesRef.current[activeSel]) {
        const selectedMesh = componentMeshesRef.current[activeSel];
        const scaleVal = 1 + Math.sin(elapsed * 6) * 0.04;
        selectedMesh.scale.set(scaleVal, scaleVal, scaleVal);
      }

      renderer.render(scene, camera);
    };

    renderLoop();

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
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animationId);
      if (currentMount && renderer.domElement) {
        currentMount.innerHTML = '';
      }
      renderer.dispose();
    };
  // CRITICAL: Only rebuild scene when the actual machine or color theme changes.
  // selectedComponentId and autoRotate use REFS, so they never cause scene teardown.
  }, [machine.id, isDark]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync autoRotate state → ref (no scene rebuild)
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  // Sync selectedComponentId prop → ref (no scene rebuild)
  useEffect(() => {
    // Reset scale of previously selected mesh
    const prev = selectedComponentIdRef.current;
    if (prev && componentMeshesRef.current[prev]) {
      componentMeshesRef.current[prev].scale.set(1, 1, 1);
    }
    selectedComponentIdRef.current = selectedComponentId;
  }, [selectedComponentId]);

  // Handle X-Ray Mode Toggle
  useEffect(() => {
    const meshes = componentMeshesRef.current;
    if (!meshes) return;
    Object.values(meshes).forEach(mesh => {
      if (mesh && mesh.material) {
        mesh.material.wireframe = xray;
      }
    });
  }, [xray]);

  const resetView = () => {
    if (cameraRef.current && machineMeshGroupRef.current) {
      cameraRef.current.position.set(4.8, 3.2, 5.2);
      cameraRef.current.lookAt(0, 0.2, 0);
      machineMeshGroupRef.current.rotation.set(0, 0, 0);
    }
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: 'clamp(320px, 45vw, 460px)',
      minHeight: '300px',
      borderRadius: '12px',
      overflow: 'hidden',
      backgroundColor: isDark ? '#070b14' : '#f1f5f9',
      border: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-md)'
    }}>
      {/* 3D Canvas Mount Point */}
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* Top Overlay Badge & Telemetry */}
      <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', right: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem', zIndex: 10, flexWrap: 'wrap' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.3rem 0.65rem',
          borderRadius: '9999px',
          backgroundColor: 'rgba(2, 132, 199, 0.18)',
          border: '1px solid rgba(56, 189, 248, 0.45)',
          color: '#0284c7',
          fontSize: '0.75rem',
          fontWeight: 700,
          backdropFilter: 'blur(10px)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <Sparkles style={{ width: '0.85rem', height: '0.85rem' }} />
          360° Twin • {machine.id}
        </div>

        <div style={{
          padding: '0.25rem 0.55rem',
          borderRadius: '6px',
          backgroundColor: isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.9)',
          border: '1px solid var(--border-color)',
          color: 'var(--text-secondary)',
          fontSize: '0.7rem',
          fontWeight: 600
        }}>
          {machine.type}
        </div>

        {hoveredComponent && (
          <div style={{
            padding: '0.25rem 0.6rem',
            borderRadius: '6px',
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            color: '#38bdf8',
            fontSize: '0.7rem',
            fontWeight: 600,
            border: '1px solid rgba(56, 189, 248, 0.3)',
            backdropFilter: 'blur(8px)'
          }}>
            {hoveredComponent}
          </div>
        )}
      </div>

      {/* 3D Controls Bar */}
      <div style={{ position: 'absolute', bottom: '0.75rem', left: '0.75rem', right: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.35rem', zIndex: 10, flexWrap: 'wrap' }}>
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.35rem 0.65rem',
            backgroundColor: autoRotate ? 'var(--color-primary)' : 'var(--bg-surface)',
            color: autoRotate ? '#ffffff' : 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-sm)',
            transition: 'all 0.15s ease'
          }}
        >
          <RotateCw style={{ width: '0.75rem', height: '0.75rem' }} /> {autoRotate ? 'Spin ON' : 'Spin OFF'}
        </button>

        <button
          onClick={() => setExploded(!exploded)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.35rem 0.65rem',
            backgroundColor: exploded ? 'var(--color-primary)' : 'var(--bg-surface)',
            color: exploded ? '#ffffff' : 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-sm)',
            transition: 'all 0.15s ease'
          }}
        >
          <Layers style={{ width: '0.75rem', height: '0.75rem' }} /> {exploded ? 'Assembled' : 'Explode'}
        </button>

        <button
          onClick={() => setXray(!xray)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.35rem 0.65rem',
            backgroundColor: xray ? 'var(--color-primary)' : 'var(--bg-surface)',
            color: xray ? '#ffffff' : 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-sm)',
            transition: 'all 0.15s ease'
          }}
        >
          <Eye style={{ width: '0.75rem', height: '0.75rem' }} /> {xray ? 'Solid' : 'X-Ray'}
        </button>

        <button
          onClick={resetView}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.35rem 0.65rem',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-sm)',
            transition: 'all 0.15s ease'
          }}
        >
          <RefreshCw style={{ width: '0.75rem', height: '0.75rem' }} /> Reset
        </button>
      </div>

      {/* 360 Hint Pill (Desktop only) */}
      <div className="desktop-only" style={{
        position: 'absolute',
        bottom: '0.75rem',
        right: '0.75rem',
        color: 'var(--text-muted)',
        fontSize: '0.7rem',
        zIndex: 10,
        pointerEvents: 'none',
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.9)',
        padding: '0.3rem 0.65rem',
        borderRadius: '6px',
        border: '1px solid var(--border-color)',
        backdropFilter: 'blur(6px)'
      }}>
        Drag mouse to rotate 360° • Scroll to zoom
      </div>
    </div>
  );
}
