import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ProjectItem } from "../data/portfolioData";
import { prefersReducedMotion, supportsWebGL } from "./createStudioEnv";

interface SpatialGalleryCanvasProps {
  projects: ProjectItem[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onSelectProject: (project: ProjectItem) => void;
  onCursorMode?: (mode: "default" | "drag" | "view") => void;
}

const VERTEX_SHADER = `
  uniform float uVelocity;
  uniform float uTime;
  uniform float uFocus;
  uniform float uHover;
  varying vec2 vUv;
  varying float vBend;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gentle museum-grade cylindrical curvature
    float nx = pos.x / 2.15;
    float curveZ = -0.22 * (nx * nx);

    // Dynamic inertia bend during drag/transition
    float velocityBend = sin(uv.y * 3.14159265) * uVelocity * 0.42;
    pos.x += velocityBend * 0.35;
    pos.z += curveZ + abs(uVelocity) * 0.16 * (1.0 - abs(nx)) + uHover * 0.08 * sin(uv.x * 3.14159);

    // Subtle spatial breathing
    pos.y += sin(uTime * 0.9 + uFocus * 2.0) * 0.025 * uFocus;

    vBend = uVelocity;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHasTexture;
  uniform float uFocus;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uMouseUv;
  uniform float uVelocity;
  varying vec2 vUv;
  varying float vBend;

  float sdRoundedRect(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = sdRoundedRect(centered, vec2(0.495, 0.495), 0.032);
    if (dist > 0.0) discard;

    // Anti-aliased outer edge + precision glass bezel line
    float edgeAlpha = smoothstep(0.0, -0.004, dist);
    float borderLine = smoothstep(-0.008, -0.002, dist) * edgeAlpha;

    // Subtle hover liquid refraction ripple
    vec2 uv = vUv;
    float dMouse = distance(uv, uMouseUv);
    float ripple = sin(dMouse * 18.0 - uTime * 4.0) * exp(-dMouse * 5.0) * 0.007 * uHover;
    uv += normalize(uv - uMouseUv + 0.0001) * ripple;

    // Slight zoom-in on hover
    uv = (uv - 0.5) * (1.0 - 0.035 * uHover) + 0.5;

    // Chromatic micro-shift during high velocity drag
    float shift = clamp(uVelocity * 0.008, -0.012, 0.012);
    vec3 texColor;
    if (uHasTexture > 0.5) {
      float r = texture2D(uTexture, uv + vec2(shift, 0.0)).r;
      float g = texture2D(uTexture, uv).g;
      float b = texture2D(uTexture, uv - vec2(shift, 0.0)).b;
      texColor = vec3(r, g, b);
    } else {
      texColor = vec3(0.08, 0.08, 0.1);
    }

    // Subtle editorial vignette
    float vig = smoothstep(0.85, 0.2, length(centered * vec2(1.15, 1.35)));
    texColor *= mix(0.76, 1.04, vig);

    // Depth dimming for side planes in perspective
    float focusLum = mix(0.38, 1.0, uFocus);
    texColor *= focusLum;

    // Warm burnished copper glass sheen following pointer
    float sheen = exp(-distance(vUv, uMouseUv) * 3.8) * 0.18 * uHover;
    texColor += vec3(0.88, 0.54, 0.32) * sheen;

    // Beveled hairline rim glow (warm alabaster / copper on focused hover)
    vec3 rimCol = mix(vec3(0.95, 0.94, 0.91) * 0.24, vec3(0.88, 0.50, 0.28) * 0.72, uFocus * (0.45 + 0.55 * uHover));
    texColor = mix(texColor, rimCol, borderLine * 0.85);

    gl_FragColor = vec4(texColor, edgeAlpha * mix(0.72, 1.0, uFocus));
  }
`;

export default function SpatialGalleryCanvas({
  projects,
  activeIndex,
  onActiveIndexChange,
  onSelectProject,
  onCursorMode,
}: SpatialGalleryCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetIndexRef = useRef(activeIndex);
  const projectsRef = useRef(projects);
  const onActiveIndexChangeRef = useRef(onActiveIndexChange);
  const onSelectProjectRef = useRef(onSelectProject);
  const onCursorModeRef = useRef(onCursorMode);

  useEffect(() => {
    targetIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    projectsRef.current = projects;
    onActiveIndexChangeRef.current = onActiveIndexChange;
    onSelectProjectRef.current = onSelectProject;
    onCursorModeRef.current = onCursorMode;
  }, [projects, onActiveIndexChange, onSelectProject, onCursorMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !supportsWebGL() || projects.length === 0) return;

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    const updateCameraDistance = (w: number) => {
      camera.position.set(0, 0.1, w < 640 ? 7.6 : w < 1024 ? 6.4 : 5.7);
    };
    updateCameraDistance(width);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

    const planeGeo = new THREE.PlaneGeometry(4.1, 2.42, 48, 32);
    const cardMeshes: THREE.Mesh[] = [];
    const loadedTextures: THREE.Texture[] = [];

    projects.forEach((proj, idx) => {
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          uTexture: { value: null },
          uHasTexture: { value: 0 },
          uFocus: { value: idx === targetIndexRef.current ? 1 : 0 },
          uHover: { value: 0 },
          uTime: { value: 0 },
          uVelocity: { value: 0 },
          uMouseUv: { value: new THREE.Vector2(0.5, 0.5) },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
      });

      loader.load(proj.image, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        mat.uniforms.uTexture.value = tex;
        mat.uniforms.uHasTexture.value = 1;
        loadedTextures.push(tex);
      });

      const mesh = new THREE.Mesh(planeGeo, mat);
      mesh.userData = { index: idx, project: proj };
      scene.add(mesh);
      cardMeshes.push(mesh);
    });

    // Subtle reflective obsidian horizon glow underneath the curved exhibition
    const floorGeo = new THREE.PlaneGeometry(18, 6);
    const floorMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - vec2(0.5, 0.5)) * vec2(1.4, 2.2);
          float d = length(p);
          float pool = smoothstep(0.82, 0.0, d);
          vec3 col = mix(vec3(0.08, 0.08, 0.10), vec3(0.85, 0.47, 0.26), 0.14);
          gl_FragColor = vec4(col, pool * 0.28);
        }
      `,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, -1.58, -0.35);
    scene.add(floorMesh);

    // Drag, Raycast, and Smooth Carousel Physics
    let currentPos = targetIndexRef.current;
    let velocity = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartPos = 0;
    let dragDeltaPx = 0;
    let hoveredIndex = -1;
    let isVisible = true;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(-10, -10);

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartPos = currentPos;
      dragDeltaPx = 0;
      updatePointer(e.clientX, e.clientY);
      renderer.domElement.setPointerCapture(e.pointerId);
      onCursorModeRef.current?.("drag");
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
      if (isDragging) {
        dragDeltaPx = e.clientX - dragStartX;
        const sensitivity = Math.max(container.clientWidth * 0.24, 160);
        const raw = dragStartPos - dragDeltaPx / sensitivity;
        const maxIdx = Math.max(projectsRef.current.length - 1, 0);
        // Elastic rubber-band resistance past ends
        if (raw < 0) {
          targetIndexRef.current = raw * 0.3;
        } else if (raw > maxIdx) {
          targetIndexRef.current = maxIdx + (raw - maxIdx) * 0.3;
        } else {
          targetIndexRef.current = raw;
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if pointer already released
      }

      const maxIdx = Math.max(projectsRef.current.length - 1, 0);
      if (Math.abs(dragDeltaPx) < 8) {
        // Treat as click: raycast cards
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(cardMeshes, false);
        if (hits.length > 0) {
          const hitMesh = hits[0].object as THREE.Mesh;
          const hitIdx = hitMesh.userData.index as number;
          const snappedCurrent = Math.round(currentPos);
          if (hitIdx === snappedCurrent) {
            onSelectProjectRef.current(hitMesh.userData.project as ProjectItem);
          } else {
            targetIndexRef.current = hitIdx;
            onActiveIndexChangeRef.current(hitIdx);
          }
        }
      } else {
        const snapped = Math.min(Math.max(Math.round(targetIndexRef.current), 0), maxIdx);
        targetIndexRef.current = snapped;
        onActiveIndexChangeRef.current(snapped);
      }
      onCursorModeRef.current?.("default");
    };

    const onPointerLeave = () => {
      hoveredIndex = -1;
      pointerNdc.set(-10, -10);
      if (!isDragging) {
        onCursorModeRef.current?.("default");
      }
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = "grab";
    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointermove", onPointerMove);
    domEl.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("pointercancel", onPointerUp);
    domEl.addEventListener("pointerleave", onPointerLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      updateCameraDistance(w);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();
      const prevPos = currentPos;
      const lerpSpeed = isDragging ? 0.18 : 0.085;
      currentPos += (targetIndexRef.current - currentPos) * lerpSpeed;
      velocity = THREE.MathUtils.lerp(velocity, (currentPos - prevPos) * 18, 0.18);

      // Raycast hover when not dragging
      if (!isDragging && pointerNdc.x > -2) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(cardMeshes, false);
        if (hits.length > 0) {
          const hit = hits[0];
          const hitMesh = hit.object as THREE.Mesh;
          hoveredIndex = hitMesh.userData.index as number;
          const mat = hitMesh.material as THREE.ShaderMaterial;
          if (hit.uv) {
            mat.uniforms.uMouseUv.value.lerp(hit.uv, 0.2);
          }
          const isCenter = hoveredIndex === Math.round(targetIndexRef.current);
          onCursorModeRef.current?.(isCenter ? "view" : "drag");
          domEl.style.cursor = isCenter ? "pointer" : "grab";
        } else {
          hoveredIndex = -1;
          onCursorModeRef.current?.("drag");
          domEl.style.cursor = "grab";
        }
      } else if (isDragging) {
        domEl.style.cursor = "grabbing";
      }

      // Position cards along curved spatial exhibition arc
      cardMeshes.forEach((mesh, idx) => {
        const offset = idx - currentPos;
        const absOffset = Math.abs(offset);

        // Curved horizontal exhibition arc
        const spacing = 4.35;
        mesh.position.x = offset * spacing;
        mesh.position.z = -Math.pow(absOffset, 1.35) * 1.45;
        mesh.position.y = -absOffset * 0.08;

        // Angle side planes subtly inward toward viewer
        mesh.rotation.y = THREE.MathUtils.clamp(-offset * 0.34, -0.78, 0.78);
        mesh.rotation.x = pointerNdc.x > -2 ? -pointerNdc.y * 0.045 * Math.max(0, 1 - absOffset) : 0;

        const scale = THREE.MathUtils.clamp(1.04 - absOffset * 0.16, 0.74, 1.04);
        mesh.scale.setScalar(scale);

        const mat = mesh.material as THREE.ShaderMaterial;
        const targetFocus = THREE.MathUtils.clamp(1.0 - absOffset * 0.85, 0, 1);
        const targetHover = hoveredIndex === idx ? 1 : 0;

        mat.uniforms.uFocus.value = THREE.MathUtils.lerp(mat.uniforms.uFocus.value, targetFocus, 0.12);
        mat.uniforms.uHover.value = THREE.MathUtils.lerp(mat.uniforms.uHover.value, targetHover, 0.12);
        mat.uniforms.uVelocity.value = reducedMotion ? 0 : velocity;
        mat.uniforms.uTime.value = reducedMotion ? 0 : elapsed;
      });

      // Gentle camera parallax
      const targetCamX = pointerNdc.x > -2 ? pointerNdc.x * 0.22 : 0;
      const targetCamY = pointerNdc.x > -2 ? 0.1 + pointerNdc.y * 0.14 : 0.1;
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05);
      camera.lookAt(0, 0, -0.4);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointercancel", onPointerUp);
      domEl.removeEventListener("pointerleave", onPointerLeave);

      planeGeo.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      cardMeshes.forEach((m) => {
        (m.material as THREE.ShaderMaterial).dispose();
      });
      loadedTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [projects]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] select-none touch-pan-y"
    />
  );
}
