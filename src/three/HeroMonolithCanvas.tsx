import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createStudioEnvironment,
  prefersReducedMotion,
  supportsWebGL,
} from "./createStudioEnv";

interface HeroMonolithCanvasProps {
  onReady?: () => void;
}

/**
 * Builds a high-resolution twisted fluted torus sculpture geometry where
 * sculptural obsidian ridges spiral seamlessly around the ring.
 */
function createSculptedTwistedTorus(
  majorRadius = 1.56,
  tubeRadius = 0.56,
  radialSegments = 180,
  tubularSegments = 96
): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= radialSegments; i++) {
    const u = (i / radialSegments) * Math.PI * 2;
    const cosU = Math.cos(u);
    const sinU = Math.sin(u);

    for (let j = 0; j <= tubularSegments; j++) {
      const v = (j / tubularSegments) * Math.PI * 2;

      // Helical liquid flutes that wrap continuously (integer twist ratio)
      const twistPhase = v * 5.0 + u * 3.0;
      const secondaryPhase = v * 10.0 - u * 2.0;
      const flute =
        0.135 * Math.sin(twistPhase) +
        0.042 * Math.cos(secondaryPhase) +
        0.025 * Math.sin(u * 4.0 + v * 2.0);

      const r = tubeRadius + flute;
      // Subtle organic breathing ovalness along major radius
      const R = majorRadius + 0.06 * Math.sin(u * 3.0);

      const cosV = Math.cos(v);
      const sinV = Math.sin(v);

      const x = (R + r * cosV) * cosU;
      const y = (R + r * cosV) * sinU;
      const z = r * sinV * 1.12;

      positions.push(x, y, z);
      uvs.push(i / radialSegments, j / tubularSegments);
    }
  }

  const stride = tubularSegments + 1;
  for (let i = 0; i < radialSegments; i++) {
    for (let j = 0; j < tubularSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);

      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function HeroMonolithCanvas({ onReady }: HeroMonolithCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !supportsWebGL()) {
      onReady?.();
      return;
    }

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, width < 768 ? 8.2 : 7.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvironment(renderer);
    scene.environment = envTexture;

    // Master sculpture group
    const monolithGroup = new THREE.Group();
    scene.add(monolithGroup);

    // Custom GLSL uniform hook for subtle living liquid displacement & copper Fresnel
    const shaderUniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };

    const sculptureGeo = createSculptedTwistedTorus(1.56, 0.56, 180, 96);
    const sculptureMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#101014"),
      metalness: 0.86,
      roughness: 0.11,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      iridescence: 0.36,
      iridescenceIOR: 1.38,
      iridescenceThicknessRange: [120, 420],
      envMapIntensity: 2.35,
    });

    sculptureMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shaderUniforms.uTime;
      shader.uniforms.uPointer = shaderUniforms.uPointer;

      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `#include <common>
         uniform float uTime;
         uniform vec2 uPointer;
         varying float vSculptGlow;`
      );

      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         float wave = sin(position.x * 2.1 + uTime * 0.85) * cos(position.y * 2.1 - uTime * 0.65);
         float pointerPull = dot(normalize(position.xy + 0.001), uPointer) * 0.06;
         transformed += objectNormal * (wave * 0.032 + pointerPull);
         vSculptGlow = wave * 0.5 + 0.5;`
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `#include <common>
         varying float vSculptGlow;`
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <dithering_fragment>",
        `vec3 viewDirFrag = normalize(vViewPosition);
         float fresnel = pow(1.0 - max(dot(normalize(normal), viewDirFrag), 0.0), 3.2);
         vec3 copperRim = vec3(0.85, 0.47, 0.26) * fresnel * (0.28 + 0.18 * vSculptGlow);
         gl_FragColor.rgb += copperRim;
         #include <dithering_fragment>`
      );
    };

    const sculptureMesh = new THREE.Mesh(sculptureGeo, sculptureMat);
    monolithGroup.add(sculptureMesh);

    // Subtle precision hairline orbital titanium ring
    const ringGeo = new THREE.TorusGeometry(2.52, 0.005, 16, 200);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#f4f1ea"),
      transparent: true,
      opacity: 0.16,
    });
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    outerRing.rotation.x = Math.PI * 0.34;
    outerRing.rotation.y = Math.PI * 0.18;
    monolithGroup.add(outerRing);

    // Subtle warm micro-dust particles for spatial scale
    const particleCount = 90;
    const pPositions = new Float32Array(particleCount * 3);
    const pScales = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPositions[i * 3] = r * Math.cos(theta) * Math.cos(phi);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * 0.75;
      pPositions[i * 3 + 2] = r * Math.sin(theta) * Math.cos(phi) - 1.2;
      pScales[i] = 0.5 + Math.random() * 1.4;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute("aScale", new THREE.BufferAttribute(pScales, 1));

    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: shaderUniforms.uTime,
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: `
        attribute float aScale;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vec3 pos = position;
          pos.y += sin(uTime * 0.35 + pos.x * 1.3) * 0.12;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = aScale * 14.0 * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          vAlpha = smoothstep(10.0, 2.5, -mvPosition.z) * 0.35;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float strength = smoothstep(0.5, 0.0, d);
          vec3 col = mix(vec3(0.95, 0.94, 0.91), vec3(0.85, 0.47, 0.26), 0.45);
          gl_FragColor = vec4(col, strength * vAlpha);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Sculpted Studio Lighting
    const copperKeyLight = new THREE.PointLight("#e6854c", 22, 18, 1.6);
    copperKeyLight.position.set(3.4, 2.2, 3.8);
    scene.add(copperKeyLight);

    const alabasterRimLight = new THREE.DirectionalLight("#f7f2ea", 2.2);
    alabasterRimLight.position.set(-4, 5, 2);
    scene.add(alabasterRimLight);

    const coolBackLight = new THREE.PointLight("#8ba0b8", 8, 16, 1.8);
    coolBackLight.position.set(-3.8, -2.5, -3.5);
    scene.add(coolBackLight);

    // Pointer + scroll physics state
    const targetPointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    let scrollFactor = 0;
    let isVisible = true;

    const handlePointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      const h = Math.max(window.innerHeight, 1);
      scrollFactor = Math.min(Math.max(window.scrollY / h, 0), 1.4);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 8.2 : 7.1;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    let signaledReady = false;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      if (!reducedMotion) {
        shaderUniforms.uTime.value = elapsed;
      }

      smoothPointer.lerp(targetPointer, 0.055);
      shaderUniforms.uPointer.value.copy(smoothPointer);

      // Slow hypnotic architectural rotation + damped cursor spring tilt
      const baseRotY = reducedMotion ? 0.35 : elapsed * 0.16;
      const baseRotX = reducedMotion ? 0.2 : Math.sin(elapsed * 0.25) * 0.14;

      sculptureMesh.rotation.y = baseRotY + smoothPointer.x * 0.55;
      sculptureMesh.rotation.x = baseRotX - smoothPointer.y * 0.42 + scrollFactor * 0.55;
      sculptureMesh.rotation.z = reducedMotion ? 0 : elapsed * 0.07;

      // Subtle scroll choreography: recedes smoothly as you enter the gallery
      const targetScale = 1.0 - scrollFactor * 0.16;
      monolithGroup.scale.setScalar(targetScale);
      monolithGroup.position.y = scrollFactor * 0.45;

      outerRing.rotation.z = reducedMotion ? 0 : -elapsed * 0.09;
      outerRing.rotation.y = Math.PI * 0.18 + smoothPointer.x * 0.22;

      particles.rotation.y = reducedMotion ? 0 : elapsed * 0.025 + smoothPointer.x * 0.08;

      // Dynamic cursor-following copper studio light
      copperKeyLight.position.x = 2.8 + smoothPointer.x * 2.8;
      copperKeyLight.position.y = 1.8 + smoothPointer.y * 2.2;

      renderer.render(scene, camera);

      if (!signaledReady) {
        signaledReady = true;
        onReady?.();
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      sculptureGeo.dispose();
      sculptureMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onReady]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
