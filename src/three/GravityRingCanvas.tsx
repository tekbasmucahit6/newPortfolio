import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createStudioEnvironment,
  prefersReducedMotion,
  supportsWebGL,
} from "./createStudioEnv";

export default function GravityRingCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !supportsWebGL()) return;

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.2, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    const group = new THREE.Group();
    scene.add(group);

    // Sculptural obsidian orbital ring
    const mainRingGeo = new THREE.TorusGeometry(2.55, 0.08, 48, 180);
    const mainRingMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#141418"),
      metalness: 0.9,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      envMapIntensity: 2.1,
    });
    const mainRing = new THREE.Mesh(mainRingGeo, mainRingMat);
    group.add(mainRing);

    // Fine burnished copper inner meridian halo
    const innerRingGeo = new THREE.TorusGeometry(2.22, 0.008, 16, 180);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#d97742"),
      transparent: true,
      opacity: 0.52,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = Math.PI * 0.18;
    group.add(innerRing);

    const copperLight = new THREE.PointLight("#e58a52", 18, 16, 1.5);
    copperLight.position.set(3.2, 2.4, 3.5);
    scene.add(copperLight);

    const pointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    let isVisible = true;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      smoothPointer.lerp(pointer, 0.04);

      group.rotation.x = 1.08 + smoothPointer.y * 0.18 + (reducedMotion ? 0 : Math.sin(t * 0.25) * 0.06);
      group.rotation.y = smoothPointer.x * 0.28 + (reducedMotion ? 0 : t * 0.12);
      innerRing.rotation.z = reducedMotion ? 0 : -t * 0.18;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", handleResize);
      mainRingGeo.dispose();
      mainRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
      aria-hidden="true"
    />
  );
}
