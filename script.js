"use strict";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const isSmallScreen = window.matchMedia("(max-width: 767px)");

// Trait cards: native buttons keep click, Enter, Space, and Tab behavior.
document.querySelectorAll(".detail-button[aria-controls]").forEach((button) => {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  if (!panel) return;

  const card = button.closest(".trait-card");
  const sarList = card?.querySelector(".sar-list");
  const evidence = card?.querySelector(".trait-evidence");
  if (sarList) panel.prepend(sarList);
  if (evidence) panel.append(evidence);

  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
    button.querySelector("span:first-child").textContent = expanded
      ? "경험 작성 안내"
      : "안내 접기";
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  document.querySelectorAll('.detail-button[aria-expanded="true"]').forEach((button) => button.click());
});
// Reveal content only when IntersectionObserver is available. Without it,
// all content remains visible so unsupported browsers never lose information.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  document.documentElement.classList.add("js-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// The SVG in the HTML is the default visual and remains visible on small
// screens, when reduced motion is requested, or if the CDN/WebGL is unavailable.
const visual = document.querySelector("[data-network-scene]");
if (visual && !isSmallScreen.matches) {
  import("https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js")
    .then((THREE) => mountNetworkWorld(THREE, visual))
    .catch(() => {
      // Keep the static SVG fallback without interrupting the rest of the page.
    });
}

function mountNetworkWorld(THREE, visualRoot) {
  const host = visualRoot.querySelector(".network-canvas");
  if (!host || !host.clientWidth || !host.clientHeight) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, host.clientWidth / host.clientHeight, 0.1, 30);
  camera.position.set(0, 0, 5.1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setSize(host.clientWidth, host.clientHeight, false);
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 2.15));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(-3, 4, 5);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight(0x8fb9e8, 2.2, 10);
  fillLight.position.set(3, -1, 3);
  scene.add(fillLight);

  const world = new THREE.Group();
  scene.add(world);

  const sphereRadius = 1.22;
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(sphereRadius, 56, 40),
    new THREE.MeshPhysicalMaterial({
      color: 0x8fb9e8,
      roughness: 0.3,
      metalness: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.28,
      transparent: true,
      opacity: 0.46
    })
  );
  world.add(core);

  // Evenly spread points across a sphere, then connect nearby points into a net.
  const points = [];
  const pointCount = 48;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < pointCount; i += 1) {
    const y = 1 - (i / (pointCount - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    points.push(new THREE.Vector3(
      Math.cos(theta) * ring * sphereRadius,
      y * sphereRadius,
      Math.sin(theta) * ring * sphereRadius
    ));
  }

  const linePositions = [];
  points.forEach((point, index) => {
    const neighbors = points
      .map((candidate, candidateIndex) => ({ candidate, candidateIndex, distance: point.distanceToSquared(candidate) }))
      .filter((item) => item.candidateIndex !== index)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);
    neighbors.forEach(({ candidate, candidateIndex }) => {
      if (candidateIndex > index) linePositions.push(point.x, point.y, point.z, candidate.x, candidate.y, candidate.z);
    });
  });
  const netGeometry = new THREE.BufferGeometry();
  netGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const net = new THREE.LineSegments(netGeometry, new THREE.LineBasicMaterial({
    color: 0x587fa8,
    transparent: true,
    opacity: 0.52
  }));
  world.add(net);

  points.forEach((point, index) => {
    const isAccent = index % 13 === 3 || index % 17 === 7;
    const node = new THREE.Mesh(
      new THREE.SphereGeometry(isAccent ? 0.05 : 0.033, 14, 12),
      new THREE.MeshStandardMaterial({
        color: isAccent ? 0xf6dc8a : (index % 3 === 0 ? 0xffffff : 0xa9cdf2),
        roughness: 0.3,
        metalness: 0.02,
        emissive: isAccent ? 0x6b571e : 0x142b42,
        emissiveIntensity: isAccent ? 0.12 : 0.08
      })
    );
    node.position.copy(point.clone().multiplyScalar(1.025));
    world.add(node);
  });

  const orbitMaterial = new THREE.MeshBasicMaterial({ color: 0x7195bb, transparent: true, opacity: 0.28 });
  const orbitOne = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.006, 5, 180), orbitMaterial);
  orbitOne.rotation.set(1.08, 0.2, -0.28);
  world.add(orbitOne);
  const orbitTwo = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.004, 5, 180), orbitMaterial.clone());
  orbitTwo.rotation.set(0.42, 1.0, 0.64);
  world.add(orbitTwo);

  const satellite = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 18, 14),
    new THREE.MeshStandardMaterial({ color: 0xf6dc8a, roughness: 0.35, emissive: 0x6b571e, emissiveIntensity: 0.12 })
  );
  satellite.position.set(1.61, 0.58, 0.15);
  world.add(satellite);

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let elapsed = 0;
  let previousTime = null;
  const animate = (time = 0) => {
    if (!prefersReducedMotion.matches) {
      const delta = previousTime === null ? 0 : (time - previousTime) / 1000;
      elapsed += Math.min(delta, 0.05);
      previousTime = time;
      currentX += (targetX - currentX) * 0.035;
      currentY += (targetY - currentY) * 0.035;
      world.rotation.y = elapsed * 0.075 + currentY * 0.12;
      world.rotation.x = Math.sin(elapsed * 0.12) * 0.035 + currentX * 0.1;
    }
    renderer.render(scene, camera);
  };

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderer.render(scene, camera);
  };

  if (!prefersReducedMotion.matches && !isSmallScreen.matches) {
    visualRoot.addEventListener("pointermove", (event) => {
      const bounds = visualRoot.getBoundingClientRect();
      targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    }, { passive: true });
    visualRoot.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    }, { passive: true });
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(host);
  } else {
    window.addEventListener("resize", resize, { passive: true });
  }

  const renderLoop = (time) => animate(time);
  renderer.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    renderer.setAnimationLoop(null);
    visualRoot.classList.remove("is-3d");
  }, { passive: false });
  visualRoot.classList.add("is-3d");

  const syncAnimation = () => {
    if (isSmallScreen.matches) {
      renderer.setAnimationLoop(null);
      visualRoot.classList.remove("is-3d");
    } else {
      visualRoot.classList.add("is-3d");
      resize();
      if (prefersReducedMotion.matches) {
        renderer.setAnimationLoop(null);
      } else {
        previousTime = null;
        renderer.setAnimationLoop(renderLoop);
      }
    }
  };
  isSmallScreen.addEventListener("change", syncAnimation);
  prefersReducedMotion.addEventListener("change", syncAnimation);
  syncAnimation();
}
