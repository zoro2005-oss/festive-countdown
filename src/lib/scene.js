import * as THREE from "three";

export const BURST_EVENT = "minuit-pile:burst";

export function triggerFirework(x = 0.5, y = 0.5) {
  window.dispatchEvent(new CustomEvent(BURST_EVENT, { detail: { x, y } }));
}

function seeded(i) {
  return ((Math.sin(i * 127.1) * 43758.5453) % 1 + 1) % 1;
}

export function mountScene(canvas, { reducedMotion = false, mobile = false } = {}) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.z = 8;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.35 : 2));
  renderer.setClearColor(0x000000, 0);

  const starCount = mobile ? 180 : 420;
  const starPositions = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    starPositions[i * 3] = (seeded(i) - 0.5) * 18;
    starPositions[i * 3 + 1] = (seeded(i + 500) - 0.5) * 22;
    starPositions[i * 3 + 2] = -2 - seeded(i + 900) * 12;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xdbeafe, size: mobile ? 0.035 : 0.045, transparent: true, opacity: 0.82 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  const disco = new THREE.Group();
  const ball = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 3),
    new THREE.MeshPhysicalMaterial({ color: 0xcbd5e1, metalness: 1, roughness: 0.2, clearcoat: 1, flatShading: true }),
  );
  disco.add(ball);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.43, 0.018, 6, 72), new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.5 }));
  ring.rotation.x = Math.PI / 2.5;
  disco.add(ring);
  disco.position.set(1.9, 0.25, 0);
  scene.add(disco);
  scene.add(new THREE.AmbientLight(0x94a3b8, 1.5));
  const key = new THREE.PointLight(0x7dd3fc, 22, 16);
  key.position.set(3, 3, 4);
  scene.add(key);
  const fill = new THREE.PointLight(0x3b82f6, 18, 14);
  fill.position.set(-4, -2, 3);
  scene.add(fill);

  const bursts = [];
  const colors = [0x3b82f6, 0x7dd3fc, 0xcbd5e1, 0xffffff];
  function addBurst(nx = Math.random(), ny = Math.random() * 0.55) {
    const count = mobile ? 34 : 58;
    const positions = new Float32Array(count * 3);
    const velocities = [];
    const origin = new THREE.Vector3((nx - 0.5) * 11, (0.5 - ny) * 7, -1.5);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = origin.x;
      positions[i * 3 + 1] = origin.y;
      positions[i * 3 + 2] = origin.z;
      const a = (i / count) * Math.PI * 2;
      const s = 0.8 + Math.random() * 1.9;
      velocities.push(new THREE.Vector3(Math.cos(a) * s, Math.sin(a) * s, (Math.random() - 0.5) * 0.6));
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: colors[Math.floor(Math.random() * colors.length)], size: mobile ? 0.045 : 0.06, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = new THREE.Points(geometry, material);
    scene.add(points);
    bursts.push({ points, velocities, age: 0, geometry, material });
  }

  let mouseX = 0, mouseY = 0, raf = 0, last = performance.now(), nextBurst = last + 1200;
  const resize = () => {
    const width = window.innerWidth, height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  const pointer = (event) => { mouseX = event.clientX / window.innerWidth - 0.5; mouseY = event.clientY / window.innerHeight - 0.5; };
  const customBurst = (event) => addBurst(event.detail?.x ?? 0.5, event.detail?.y ?? 0.5);
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", pointer, { passive: true });
  window.addEventListener(BURST_EVENT, customBurst);

  const render = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    const scroll = window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    if (!reducedMotion) {
      stars.rotation.y += dt * 0.012;
      disco.rotation.y += dt * 0.2;
      disco.rotation.x += (mouseY * 0.22 - disco.rotation.x) * (1 - Math.exp(-3 * dt));
      disco.rotation.z += (-mouseX * 0.22 - disco.rotation.z) * (1 - Math.exp(-3 * dt));
      camera.position.y += ((-scroll * 2.6) - camera.position.y) * (1 - Math.exp(-2 * dt));
      if (now > nextBurst) { addBurst(0.12 + Math.random() * 0.76, 0.08 + Math.random() * 0.38); nextBurst = now + 2000 + Math.random() * Math.max(1200, 4200 - scroll * 2600); }
      for (let j = bursts.length - 1; j >= 0; j -= 1) {
        const burst = bursts[j]; burst.age += dt;
        const pos = burst.geometry.attributes.position;
        for (let i = 0; i < burst.velocities.length; i += 1) {
          const v = burst.velocities[i]; v.y -= 0.5 * dt;
          pos.setXYZ(i, pos.getX(i) + v.x * dt, pos.getY(i) + v.y * dt, pos.getZ(i) + v.z * dt);
        }
        pos.needsUpdate = true; burst.material.opacity = Math.max(0, 1 - burst.age / 1.8);
        if (burst.age > 1.8) { scene.remove(burst.points); burst.geometry.dispose(); burst.material.dispose(); bursts.splice(j, 1); }
      }
    }
    renderer.render(scene, camera);
    if (!document.hidden) raf = requestAnimationFrame(render);
  };
  const visibility = () => { if (!document.hidden) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(render); } };
  document.addEventListener("visibilitychange", visibility);
  raf = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", pointer);
    window.removeEventListener(BURST_EVENT, customBurst);
    document.removeEventListener("visibilitychange", visibility);
    bursts.forEach((b) => { b.geometry.dispose(); b.material.dispose(); });
    starGeo.dispose(); starMat.dispose();
    ball.geometry.dispose(); ball.material.dispose(); ring.geometry.dispose(); ring.material.dispose();
    renderer.dispose();
  };
}
