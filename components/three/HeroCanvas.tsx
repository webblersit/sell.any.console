"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // ── Renderer ───────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

    // ── Scene & Camera ─────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 2, 10);

    // ── Lights ─────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const pl1 = new THREE.PointLight(0x4f7bff, 18, 20);
    pl1.position.set(4, 6, 4);
    scene.add(pl1);
    const pl2 = new THREE.PointLight(0x6e2eff, 12, 18);
    pl2.position.set(-4, -3, -4);
    scene.add(pl2);
    const pl3 = new THREE.PointLight(0x00e0ff, 8, 14);
    pl3.position.set(0, 4, -6);
    scene.add(pl3);

    // ── Particle Field ─────────────────────────────────────────
    const COUNT = 1800;
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const palette = [
      new THREE.Color("#4F7BFF"),
      new THREE.Color("#6E2EFF"),
      new THREE.Color("#00E0FF"),
      new THREE.Color("#ffffff"),
    ];
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 28;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      const c = palette[Math.floor(Math.random() * palette.length)]!;
      col[i * 3 + 0] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── Grid Lines ─────────────────────────────────────────────
    const gridVerts: number[] = [];
    const SPAN = 14;
    const STEP = 2;
    for (let x = -SPAN; x <= SPAN; x += STEP) {
      gridVerts.push(x, -0.1, -SPAN, x, -0.1, SPAN);
    }
    for (let z = -SPAN; z <= SPAN; z += STEP) {
      gridVerts.push(-SPAN, -0.1, z, SPAN, -0.1, z);
    }
    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(gridVerts), 3)
    );
    const gMat = new THREE.LineBasicMaterial({
      color: 0x4f7bff,
      transparent: true,
      opacity: 0.08,
    });
    const grid = new THREE.LineSegments(gGeo, gMat);
    scene.add(grid);

    // ── Floating Spheres ───────────────────────────────────────
    const SPHERE_POS: [number, number, number][] = [
      [-4, 1, -3],
      [4, -1, -5],
      [0, 3, -7],
      [-6, -2, -2],
    ];
    const spheres = SPHERE_POS.map(([x, y, z]) => {
      const geo = new THREE.SphereGeometry(0.12, 16, 16);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x00e0ff,
        emissive: 0x00e0ff,
        emissiveIntensity: 2,
        transparent: true,
        opacity: 0.7,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      return { mesh, baseY: y, baseX: x };
    });

    // ── Resize ─────────────────────────────────────────────────
    const onResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    // ── Animation Loop ─────────────────────────────────────────
    const clock = new THREE.Clock();
    let rafId: number;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      particles.rotation.y = t * 0.018;
      particles.rotation.x = Math.sin(t * 0.007) * 0.12;

      grid.position.z = (t * 0.8) % 2;

      spheres.forEach(({ mesh, baseY, baseX }, i) => {
        mesh.position.y = baseY + Math.sin(t * 0.6 + baseX) * 0.5;
        mesh.rotation.y = t * 0.3 + i;
      });

      renderer.render(scene, camera);
    };
    tick();

    // ── Cleanup ────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      pGeo.dispose();
      pMat.dispose();
      gGeo.dispose();
      gMat.dispose();
      spheres.forEach(({ mesh }) => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
        scene.remove(mesh);
      });
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ display: "block" }}
    />
  );
}
