import * as THREE from "three";

export function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Generates an architectural dark-studio PMREM environment texture with warm
 * burnished-copper and soft alabaster lightformers (zero external HDR fetches).
 */
export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color("#060608");

  const addPanel = (
    color: string,
    intensity: number,
    width: number,
    height: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    envScene.add(mesh);
  };

  // Warm burnished copper key softbox (left-top)
  addPanel("#e58a52", 4.2, 8, 4.5, [-7, 5, 6]);
  // Crisp warm alabaster rim strip (top-right)
  addPanel("#f6efe4", 3.6, 10, 2.2, [6, 7, 4]);
  // Deep terracotta under-bounce (bottom-right)
  addPanel("#c46332", 2.8, 7, 3.2, [6, -5, 5]);
  // Soft cool titanium edge strip (rear-left)
  addPanel("#b8c2d0", 1.8, 9, 1.6, [-7, 1, -6]);
  // Subtle overhead diffuser
  addPanel("#fff4e6", 1.6, 12, 12, [0, 10, 0]);
  // Fine horizontal copper highlight bar (front-right grazing)
  addPanel("#f2a46f", 3.2, 12, 0.8, [3, 2, -8]);

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();

  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });

  return rt.texture;
}
