import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  createStudioEnvironment,
  prefersReducedMotion,
  supportsWebGL,
} from "./createStudioEnv";

interface ArchitectureLayersCanvasProps {
  activeIndex: number;
  onSelectLayer?: (index: number) => void;
}

/**
 * Generates high-DPI transparent etched architectural schematic diagrams
 * tailored to each engineering layer (Frontend/WebGL, Mobile, Full-Stack, Games).
 */
function createEtchedSchematicTexture(layerIndex: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.clearRect(0, 0, size, size);

  // Subtle inner hairline frame & corner crosshairs
  ctx.strokeStyle = "rgba(244, 241, 234, 0.32)";
  ctx.lineWidth = 2;
  ctx.strokeRect(72, 72, size - 144, size - 144);

  // Corner registration marks
  const corners = [
    [110, 110],
    [size - 110, 110],
    [110, size - 110],
    [size - 110, size - 110],
  ];
  ctx.strokeStyle = "rgba(217, 119, 66, 0.7)";
  ctx.lineWidth = 2;
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy);
    ctx.lineTo(cx + 14, cy);
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx, cy + 14);
    ctx.stroke();
  });

  // Top-left technical code stamp
  ctx.fillStyle = "rgba(244, 241, 234, 0.55)";
  ctx.font = "500 22px 'JetBrains Mono', monospace";
  const labels = [
    "01 // WEBGL & UI PIPELINE",
    "02 // MOBILE RUNTIME CORE",
    "03 // API & DATA TOPOLOGY",
    "04 // REALTIME GAME LOOP",
  ];
  ctx.fillText(labels[layerIndex] ?? "LAYER", 104, 152);

  ctx.strokeStyle = "rgba(244, 241, 234, 0.58)";
  ctx.lineWidth = 2.5;

  if (layerIndex === 0) {
    // Layer 0: WebGL Shader Wave + UI Golden Grid & Node Graph
    ctx.beginPath();
    for (let x = 150; x <= 874; x += 6) {
      const t = (x - 150) / 724;
      const y = 480 + Math.sin(t * Math.PI * 3.0) * 115 * Math.sin(t * Math.PI);
      if (x === 150) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Copper Bezier harmonic overlay
    ctx.strokeStyle = "rgba(217, 119, 66, 0.85)";
    ctx.beginPath();
    for (let x = 150; x <= 874; x += 6) {
      const t = (x - 150) / 724;
      const y = 480 + Math.cos(t * Math.PI * 2.0) * 80;
      if (x === 150) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Precision grid box top-right
    ctx.strokeStyle = "rgba(244, 241, 234, 0.35)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(640 + i * 50, 210);
      ctx.lineTo(640 + i * 50, 410);
      ctx.moveTo(640, 210 + i * 50);
      ctx.lineTo(840, 210 + i * 50);
      ctx.stroke();
    }

    // Circuit trace lines
    ctx.strokeStyle = "rgba(244, 241, 234, 0.45)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(180, 740);
    ctx.lineTo(420, 740);
    ctx.lineTo(490, 670);
    ctx.lineTo(820, 670);
    ctx.stroke();
    [
      [180, 740],
      [490, 670],
      [820, 670],
    ].forEach(([nx, ny]) => {
      ctx.fillStyle = "#D97742";
      ctx.beginPath();
      ctx.arc(nx, ny, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (layerIndex === 1) {
    // Layer 1: Mobile Device Wireframe + Circular Touch Radar
    ctx.strokeRect(210, 240, 250, 520);
    ctx.strokeRect(236, 290, 198, 410);
    ctx.beginPath();
    ctx.arc(335, 732, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Touch gesture rings on right
    [70, 130, 190].forEach((r, idx) => {
      ctx.strokeStyle =
        idx === 1 ? "rgba(217, 119, 66, 0.85)" : "rgba(244, 241, 234, 0.4)";
      ctx.beginPath();
      ctx.arc(680, 500, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Connecting lines
    ctx.strokeStyle = "rgba(244, 241, 234, 0.5)";
    ctx.beginPath();
    ctx.moveTo(460, 420);
    ctx.lineTo(540, 420);
    ctx.lineTo(580, 460);
    ctx.stroke();
  } else if (layerIndex === 2) {
    // Layer 2: Relational API & Database Mesh
    const nodes = [
      [250, 320],
      [512, 260],
      [770, 340],
      [290, 680],
      [512, 520],
      [750, 700],
    ];
    ctx.strokeStyle = "rgba(244, 241, 234, 0.42)";
    ctx.beginPath();
    nodes.forEach(([x1, y1], i) => {
      nodes.forEach(([x2, y2], j) => {
        if (j > i && Math.hypot(x2 - x1, y2 - y1) < 380) {
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
      });
    });
    ctx.stroke();

    nodes.forEach(([nx, ny], idx) => {
      ctx.fillStyle = idx === 4 ? "#D97742" : "#0B0B0E";
      ctx.strokeStyle = idx === 4 ? "#EB9462" : "rgba(244, 241, 234, 0.72)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(nx, ny, idx === 4 ? 34 : 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  } else {
    // Layer 3: Isometric Game Physics & Vector Field
    ctx.strokeStyle = "rgba(244, 241, 234, 0.35)";
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(512 + i * 70 - 200, 520 - 120 + i * 28);
      ctx.lineTo(512 + i * 70 + 200, 520 + 120 + i * 28);
      ctx.stroke();
    }
    // Central cube projection
    ctx.strokeStyle = "rgba(217, 119, 66, 0.9)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(512, 280);
    ctx.lineTo(680, 375);
    ctx.lineTo(680, 565);
    ctx.lineTo(512, 660);
    ctx.lineTo(344, 565);
    ctx.lineTo(344, 375);
    ctx.closePath();
    ctx.moveTo(512, 280);
    ctx.lineTo(512, 470);
    ctx.lineTo(680, 375);
    ctx.moveTo(512, 470);
    ctx.lineTo(344, 375);
    ctx.moveTo(512, 470);
    ctx.lineTo(512, 660);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export default function ArchitectureLayersCanvas({
  activeIndex,
  onSelectLayer,
}: ArchitectureLayersCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(activeIndex);
  const onSelectLayerRef = useRef(onSelectLayer);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onSelectLayerRef.current = onSelectLayer;
  }, [onSelectLayer]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !supportsWebGL()) return;

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(4.8, 3.9, 5.2);
    camera.lookAt(0, -0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    // Geometries shared across all 4 glass architecture plates
    const plateGeo = new RoundedBoxGeometry(3.0, 0.11, 3.0, 5, 0.04);
    const schematicGeo = new THREE.PlaneGeometry(2.86, 2.86);
    const rimGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.01, 0.115, 3.01));
    const boltGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.145, 24);
    const boltMat = new THREE.MeshStandardMaterial({
      color: "#c8c5be",
      metalness: 0.92,
      roughness: 0.22,
    });

    interface PlateEntry {
      group: THREE.Group;
      glassMat: THREE.MeshPhysicalMaterial;
      rimMat: THREE.LineBasicMaterial;
      schematicMat: THREE.MeshBasicMaterial;
      schematicTex: THREE.CanvasTexture;
      hitMesh: THREE.Mesh;
    }

    const plates: PlateEntry[] = [];
    const boltOffsets: [number, number][] = [
      [-1.22, -1.22],
      [1.22, -1.22],
      [-1.22, 1.22],
      [1.22, 1.22],
    ];

    for (let i = 0; i < 4; i++) {
      const group = new THREE.Group();

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#141418"),
        metalness: 0.22,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: 0.84,
        envMapIntensity: 2.1,
        emissive: new THREE.Color("#d97742"),
        emissiveIntensity: 0.02,
      });

      const plateMesh = new THREE.Mesh(plateGeo, glassMat);
      plateMesh.userData = { layerIndex: i };
      group.add(plateMesh);

      // Etched schematic graphic floating cleanly on top face
      const schematicTex = createEtchedSchematicTexture(i);
      const schematicMat = new THREE.MeshBasicMaterial({
        map: schematicTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      });
      const schematicMesh = new THREE.Mesh(schematicGeo, schematicMat);
      schematicMesh.rotation.x = -Math.PI / 2;
      schematicMesh.position.y = 0.06;
      group.add(schematicMesh);

      // Crisp architectural rim outline
      const rimMat = new THREE.LineBasicMaterial({
        color: new THREE.Color("#f4f1ea"),
        transparent: true,
        opacity: 0.22,
      });
      const rimLines = new THREE.LineSegments(rimGeo, rimMat);
      group.add(rimLines);

      // 4 precision titanium corner bolts
      boltOffsets.forEach(([bx, bz]) => {
        const bolt = new THREE.Mesh(boltGeo, boltMat);
        bolt.position.set(bx, 0, bz);
        group.add(bolt);
      });

      stackGroup.add(group);
      plates.push({
        group,
        glassMat,
        rimMat,
        schematicMat,
        schematicTex,
        hitMesh: plateMesh,
      });
    }

    // Warm copper edge key light + crisp alabaster studio top light
    const copperLight = new THREE.PointLight("#e8864c", 20, 14, 1.5);
    copperLight.position.set(3.2, 2.2, 2.8);
    scene.add(copperLight);

    const rimLight = new THREE.DirectionalLight("#f7f2ea", 2.0);
    rimLight.position.set(-3, 5, 3);
    scene.add(rimLight);

    const warmUnder = new THREE.PointLight("#c46231", 8, 12, 1.6);
    warmUnder.position.set(-2.5, -2.6, 2.5);
    scene.add(warmUnder);

    const pointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let isVisible = true;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerLeave = () => {
      pointer.set(0, 0);
    };

    const handleClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(
        plates.map((p) => p.hitMesh),
        false
      );
      if (hits.length > 0) {
        const idx = hits[0].object.userData.layerIndex as number;
        onSelectLayerRef.current?.(idx);
      }
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = "pointer";
    domEl.addEventListener("pointermove", handlePointerMove);
    domEl.addEventListener("pointerleave", handlePointerLeave);
    domEl.addEventListener("click", handleClick);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const copperColor = new THREE.Color("#e88c56");
    const alabasterColor = new THREE.Color("#f4f1ea");
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      smoothPointer.lerp(pointer, 0.06);

      const active = activeIndexRef.current;

      // Subtle floating rotation of entire architectural stack
      stackGroup.rotation.y =
        (reducedMotion ? 0 : Math.sin(elapsed * 0.35) * 0.09) + smoothPointer.x * 0.25;
      stackGroup.rotation.x = smoothPointer.y * 0.12;

      // Top plate = index 0 (highest), bottom plate = index 3 (lowest)
      plates.forEach((p, idx) => {
        const isActive = idx === active;
        const baseOrder = 1.5 - idx; // 1.5, 0.5, -0.5, -1.5
        let targetY = baseOrder * 0.72;

        // Expand gap around active plate for crisp exploded inspection
        if (idx < active) targetY += 0.34;
        if (idx > active) targetY -= 0.24;
        if (isActive) targetY += 0.12 + (reducedMotion ? 0 : Math.sin(elapsed * 1.6) * 0.04);

        p.group.position.y = THREE.MathUtils.lerp(p.group.position.y, targetY, 0.09);

        const targetOffsetX = isActive ? 0.22 : 0;
        const targetOffsetZ = isActive ? 0.22 : 0;
        p.group.position.x = THREE.MathUtils.lerp(p.group.position.x, targetOffsetX, 0.09);
        p.group.position.z = THREE.MathUtils.lerp(p.group.position.z, targetOffsetZ, 0.09);

        const targetTiltX = isActive ? 0.075 : 0;
        const targetTiltZ = isActive ? -0.055 : 0;
        p.group.rotation.x = THREE.MathUtils.lerp(p.group.rotation.x, targetTiltX, 0.09);
        p.group.rotation.z = THREE.MathUtils.lerp(p.group.rotation.z, targetTiltZ, 0.09);

        const targetScale = isActive ? 1.045 : 0.97;
        p.group.scale.x = THREE.MathUtils.lerp(p.group.scale.x, targetScale, 0.09);
        p.group.scale.y = THREE.MathUtils.lerp(p.group.scale.y, targetScale, 0.09);
        p.group.scale.z = THREE.MathUtils.lerp(p.group.scale.z, targetScale, 0.09);

        // Luminous copper highlight on active beveled rim + schematic clarity
        p.rimMat.color.lerp(isActive ? copperColor : alabasterColor, 0.1);
        p.rimMat.opacity = THREE.MathUtils.lerp(p.rimMat.opacity, isActive ? 0.88 : 0.18, 0.1);
        p.schematicMat.opacity = THREE.MathUtils.lerp(
          p.schematicMat.opacity,
          isActive ? 0.95 : 0.32,
          0.1
        );
        p.glassMat.emissiveIntensity = THREE.MathUtils.lerp(
          p.glassMat.emissiveIntensity,
          isActive ? 0.09 : 0.01,
          0.1
        );
      });

      // Copper key light follows active layer height smoothly
      const activeY = (1.5 - active) * 0.72 + 0.4;
      copperLight.position.y = THREE.MathUtils.lerp(copperLight.position.y, activeY, 0.07);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      domEl.removeEventListener("pointermove", handlePointerMove);
      domEl.removeEventListener("pointerleave", handlePointerLeave);
      domEl.removeEventListener("click", handleClick);

      plateGeo.dispose();
      schematicGeo.dispose();
      rimGeo.dispose();
      boltGeo.dispose();
      boltMat.dispose();
      plates.forEach((p) => {
        p.glassMat.dispose();
        p.rimMat.dispose();
        p.schematicMat.dispose();
        p.schematicTex.dispose();
      });
      envTexture.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px]"
    />
  );
}
