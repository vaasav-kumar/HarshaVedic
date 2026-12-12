import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import * as THREE from "three";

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

function createSoftTexture() {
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
  g.addColorStop(0.3, "rgba(255,255,255,0.55)");
  g.addColorStop(0.65, "rgba(255,255,255,0.12)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Visible floating orbs — always animates (no WebGL required). */
function MotionOrbs({ reduced }: { reduced: boolean | null }) {
  const orbs = [
    {
      className:
        "left-[-8%] top-[12%] h-[42vmin] w-[42vmin] bg-brand/25",
      duration: 9,
      x: [0, 40, -20, 0],
      y: [0, -50, 30, 0],
      scale: [1, 1.15, 0.92, 1],
    },
    {
      className:
        "right-[-6%] top-[18%] h-[48vmin] w-[48vmin] bg-lux-gold/35",
      duration: 11,
      x: [0, -45, 25, 0],
      y: [0, 35, -40, 0],
      scale: [1, 0.9, 1.12, 1],
    },
    {
      className:
        "bottom-[8%] left-[18%] h-[36vmin] w-[36vmin] bg-brand-muted/40",
      duration: 10,
      x: [0, 30, -35, 0],
      y: [0, -25, 40, 0],
      scale: [1, 1.1, 0.95, 1],
    },
    {
      className:
        "right-[16%] bottom-[14%] h-[30vmin] w-[30vmin] bg-accent-soft/50",
      duration: 8,
      x: [0, -25, 20, 0],
      y: [0, 30, -20, 0],
      scale: [1, 1.08, 0.94, 1],
    },
    {
      className:
        "left-[40%] top-[40%] h-[24vmin] w-[24vmin] bg-lux-gold-bright/30",
      duration: 12,
      x: [0, 50, -30, 0],
      y: [0, -35, 25, 0],
      scale: [1, 1.2, 0.88, 1],
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${orb.className}`}
          animate={
            reduced
              ? undefined
              : {
                  x: orb.x,
                  y: orb.y,
                  scale: orb.scale,
                }
          }
          transition={
            reduced
              ? undefined
              : {
                  duration: orb.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}

type Spec = {
  color: number;
  x: number;
  y: number;
  z: number;
  scale: number;
  speed: number;
  phase: number;
  drift: number;
  opacity: number;
};

const ORBS: Spec[] = [
  {
    color: 0x22c55e,
    x: -3.2,
    y: 1.6,
    z: -1.2,
    scale: 4.8,
    speed: 0.35,
    phase: 0.2,
    drift: 1.2,
    opacity: 0.55,
  },
  {
    color: 0xc6a35a,
    x: 3.4,
    y: 0.8,
    z: -1,
    scale: 4.2,
    speed: 0.28,
    phase: 1.5,
    drift: 1.0,
    opacity: 0.65,
  },
  {
    color: 0x15803d,
    x: -0.8,
    y: -1.8,
    z: -1.8,
    scale: 5.5,
    speed: 0.22,
    phase: 2.8,
    drift: 1.1,
    opacity: 0.4,
  },
  {
    color: 0xe8d5a3,
    x: 2.0,
    y: -1.2,
    z: -2,
    scale: 3.6,
    speed: 0.4,
    phase: 4.0,
    drift: 0.9,
    opacity: 0.6,
  },
  {
    color: 0xd97706,
    x: -2.6,
    y: 0.4,
    z: -1.5,
    scale: 3.0,
    speed: 0.32,
    phase: 5.1,
    drift: 1.0,
    opacity: 0.45,
  },
];

/**
 * Animated light-section backdrop:
 * 1) Motion orbs (always visible)
 * 2) Three.js sprites/particles when WebGL works and section is on screen
 */
export function SectionLightThreeBackground({
  className = "",
}: {
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.05 },
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || !inView || prefersReducedMotion) return;
    if (!canCreateWebGL()) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      });
    } catch {
      return;
    }

    if (!renderer.getContext()) {
      renderer.dispose();
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.z = 8.5;

    renderer.setClearColor(0x000000, 0);
    Object.assign(renderer.domElement.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
    });
    mount.appendChild(renderer.domElement);

    const glow = createSoftTexture();
    const sprites: THREE.Sprite[] = [];

    ORBS.forEach((spec) => {
      const mat = new THREE.SpriteMaterial({
        map: glow,
        color: spec.color,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        // Normal blending reads on light backgrounds; additive washes out
        blending: THREE.NormalBlending,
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
        baseOpacity: spec.opacity,
      };
      scene.add(sprite);
      sprites.push(sprite);
    });

    const particleCount = 64;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = -0.5 - Math.random() * 3;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xb45309,
      size: 0.14,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.NormalBlending,
      map: glow,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let disposed = false;
    let frame = 0;
    const clock = new THREE.Clock();

    const syncSize = () => {
      if (!mount || disposed) return;
      const w = mount.clientWidth || mount.parentElement?.clientWidth || 0;
      const h = mount.clientHeight || mount.parentElement?.clientHeight || 0;
      if (w < 2 || h < 2) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
    };

    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", syncSize);
    const ro = new ResizeObserver(syncSize);
    ro.observe(mount);
    if (mount.parentElement) ro.observe(mount.parentElement);
    requestAnimationFrame(() => {
      syncSize();
      requestAnimationFrame(syncSize);
    });

    const animate = () => {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      sprites.forEach((sprite) => {
        const { base, speed, phase, drift, baseScale, baseOpacity } =
          sprite.userData;
        sprite.position.x = base.x + Math.sin(t * speed + phase) * drift;
        sprite.position.y =
          base.y + Math.cos(t * speed * 0.85 + phase) * (drift * 0.75);
        sprite.scale.setScalar(
          baseScale * (1 + Math.sin(t * speed * 1.5 + phase) * 0.14),
        );
        (sprite.material as THREE.SpriteMaterial).opacity =
          baseOpacity * (0.8 + Math.sin(t * speed + phase) * 0.2);
      });

      particles.rotation.z = t * 0.06;
      const pos = particleGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        pos.array[i * 3 + 1] += Math.sin(t * 0.55 + i) * 0.002;
      }
      pos.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", syncSize);
      ro.disconnect();
      renderer.domElement.removeEventListener(
        "webglcontextlost",
        onContextLost,
      );
      sprites.forEach((s) => {
        (s.material as THREE.SpriteMaterial).dispose();
        scene.remove(s);
      });
      particleGeo.dispose();
      particleMat.dispose();
      scene.remove(particles);
      glow.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [inView, prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <MotionOrbs reduced={prefersReducedMotion} />
      {inView && !prefersReducedMotion && (
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
