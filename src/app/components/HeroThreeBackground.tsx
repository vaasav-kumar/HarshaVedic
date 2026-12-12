import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.2, "rgba(255,255,255,0.65)");
  g.addColorStop(0.45, "rgba(255,255,255,0.22)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function canCreateWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uPulse;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
    float d = length(p - m);

    float attract = exp(-d * 1.8) * (1.1 + uPulse);
    vec2 flow = p + (m - p) * attract * 0.7;
    flow += 0.12 * vec2(
      sin(uTime * 0.4 + p.y * 2.8),
      cos(uTime * 0.33 + p.x * 2.2)
    );

    float n = fbm(flow * 2.2 + uTime * 0.12);
    float veins = smoothstep(0.42, 0.78, n);
    float bloom = exp(-d * d * 2.8) * (0.55 + uPulse * 0.5);

    vec3 night = vec3(0.024, 0.102, 0.071);
    vec3 forest = vec3(0.047, 0.231, 0.157);
    vec3 emerald = vec3(0.102, 0.361, 0.251);
    vec3 gold = vec3(0.776, 0.639, 0.353);
    vec3 bright = vec3(0.910, 0.835, 0.639);

    vec3 col = mix(night, forest, vUv.y * 0.65 + n * 0.25);
    col = mix(col, emerald, veins * 0.55);
    col = mix(col, gold, veins * veins * 0.45);
    col += bright * bloom * 0.55;
    col += gold * sin(n * 12.0 + uTime) * veins * 0.08;

    float vig = smoothstep(1.4, 0.2, length(p * vec2(0.75, 1.05)));
    col *= mix(0.55, 1.0, vig);

    gl_FragColor = vec4(col, 0.88);
  }
`;

type Orb = {
  color: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  speed: number;
  phase: number;
  drift: number;
};

const ORBS: Orb[] = [
  { color: 0xc6a35a, x: 3.6, y: 1.4, z: -1, scale: 5.2, speed: 0.22, phase: 0.2, drift: 0.7 },
  { color: 0x1a5c40, x: -4.2, y: -0.6, z: -2, scale: 6.4, speed: 0.16, phase: 1.4, drift: 0.85 },
  { color: 0xe8d5a3, x: -1.2, y: 2.2, z: -0.5, scale: 3.4, speed: 0.28, phase: 2.1, drift: 0.5 },
  { color: 0x2d6a4f, x: 2.4, y: -2.0, z: -2.5, scale: 4.8, speed: 0.19, phase: 3.3, drift: 0.65 },
  { color: 0xc6a35a, x: -3.0, y: 1.8, z: -3, scale: 3.8, speed: 0.24, phase: 4.0, drift: 0.55 },
  { color: 0x52b788, x: 0.6, y: -1.4, z: -1.2, scale: 4.2, speed: 0.2, phase: 5.1, drift: 0.6 },
];

/** CSS orbs when WebGL is unavailable (sandboxed / disabled GPU). */
function CssFallbackBackground() {
  return (
    <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute -left-[10%] top-[8%] h-[42vmin] w-[42vmin] animate-blob rounded-full bg-[radial-gradient(circle,rgba(198,163,90,0.45)_0%,transparent_70%)] blur-2xl" />
      <div className="absolute -right-[8%] top-[18%] h-[48vmin] w-[48vmin] animate-blob animation-delay-2000 rounded-full bg-[radial-gradient(circle,rgba(26,92,64,0.55)_0%,transparent_70%)] blur-2xl" />
      <div className="absolute bottom-[12%] left-[28%] h-[36vmin] w-[36vmin] animate-blob animation-delay-4000 rounded-full bg-[radial-gradient(circle,rgba(232,213,163,0.35)_0%,transparent_70%)] blur-3xl" />
      <div className="absolute right-[22%] bottom-[20%] h-[30vmin] w-[30vmin] animate-blob rounded-full bg-[radial-gradient(circle,rgba(82,183,136,0.4)_0%,transparent_70%)] blur-2xl" />
    </div>
  );
}

/** Cinematic luxury field — deep caustics + large gold/emerald orbs. */
export function HeroThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const inViewRef = useRef(true);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const root = mount.parentElement ?? mount;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "80px", threshold: 0.05 },
    );
    io.observe(root);

    if (!canCreateWebGL()) {
      setUseFallback(true);
      return () => io.disconnect();
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      setUseFallback(true);
      return () => io.disconnect();
    }

    // Some environments construct the renderer but still have a lost/null context
    const gl = renderer.getContext();
    if (!gl) {
      renderer.dispose();
      setUseFallback(true);
      return () => io.disconnect();
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.z = 8;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: {
        value: new THREE.Vector2(mount.clientWidth, mount.clientHeight),
      },
      uPulse: { value: 0 },
    };

    const causticMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
    });
    const caustic = new THREE.Mesh(new THREE.PlaneGeometry(22, 14), causticMat);
    caustic.position.z = -4;
    scene.add(caustic);

    const glowTexture = createGlowTexture();
    const sprites: THREE.Sprite[] = [];

    ORBS.forEach((spec) => {
      const mat = new THREE.SpriteMaterial({
        map: glowTexture,
        color: spec.color,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.setScalar(spec.scale);
      sprite.position.set(spec.x, spec.y, spec.z);
      sprite.userData = {
        base: sprite.position.clone(),
        speed: spec.speed,
        phase: spec.phase,
        drift: spec.drift,
        baseScale: spec.scale,
      };
      scene.add(sprite);
      sprites.push(sprite);
    });

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, nx: 0, ny: 0 };
    let pulse = 0;
    let disposed = false;

    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.ty = 1 - (event.clientY - rect.top) / Math.max(rect.height, 1);
      pointer.nx = pointer.tx * 2 - 1;
      pointer.ny = pointer.ty * 2 - 1;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reducedMotion) return;
      const rect = mount.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (inside) pulse = 1.4;
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      setUseFallback(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      frameId = requestAnimationFrame(animate);

      // Skip WebGL work while hero is off-screen — keeps upward scroll smooth
      if (!inViewRef.current) return;

      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;
      uniforms.uMouse.value.set(pointer.x, pointer.y);

      if (!reducedMotion) {
        uniforms.uTime.value = t;
        pulse *= 0.9;
        uniforms.uPulse.value = pulse;

        sprites.forEach((sprite) => {
          const { base, speed, phase, drift, baseScale } = sprite.userData as {
            base: THREE.Vector3;
            speed: number;
            phase: number;
            drift: number;
            baseScale: number;
          };
          sprite.position.x =
            base.x + Math.sin(t * speed + phase) * drift + pointer.nx * 1.1;
          sprite.position.y =
            base.y +
            Math.cos(t * speed * 0.85 + phase) * drift * 0.75 +
            pointer.ny * 0.7;
          const breathe =
            1 + Math.sin(t * speed * 1.5 + phase) * 0.08 + pulse * 0.12;
          sprite.scale.setScalar(baseScale * breathe);
        });

        camera.position.x += (pointer.nx * 0.55 - camera.position.x) * 0.04;
        camera.position.y += (pointer.ny * 0.35 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }

      try {
        renderer.render(scene, camera);
      } catch {
        disposed = true;
        setUseFallback(true);
      }
    };
    animate();

    const onResize = () => {
      if (disposed) return;
      const w = mount.clientWidth;
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(mount);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      causticMat.dispose();
      caustic.geometry.dispose();
      sprites.forEach((s) => (s.material as THREE.SpriteMaterial).dispose());
      glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (useFallback) {
    return <CssFallbackBackground />;
  }

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-[2]"
      aria-hidden
    />
  );
}
