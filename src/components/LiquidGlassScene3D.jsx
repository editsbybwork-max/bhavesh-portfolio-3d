import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function LiquidGlassScene3D({ theme = 'obsidian' }) {
  const containerRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 12.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    scene.environment = envTexture;

    // Studio key, rim, and fill lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x64b5ff, 2.2);
    rimLight.position.set(-7, -3, -4);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xd8ecff, 1.8, 30);
    warmFill.position.set(0, 4, 6);
    scene.add(warmFill);

    // Master rig positioned gracefully to frame the hero & respond to scroll
    const masterRig = new THREE.Group();
    masterRig.position.set(2.4, 0.25, -1.2);
    scene.add(masterRig);

    // Materials: Apple Liquid Glass & Anodized Titanium
    const liquidGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.94,
      opacity: 1,
      transparent: true,
      roughness: 0.05,
      metalness: 0.02,
      ior: 1.52,
      thickness: 1.6,
      iridescence: 0.4,
      iridescenceIOR: 1.3,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color(0xcce8ff),
      attenuationDistance: 4.5,
    });

    const tintedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x8cc8ff,
      transmission: 0.88,
      opacity: 1,
      transparent: true,
      roughness: 0.08,
      metalness: 0.05,
      ior: 1.48,
      thickness: 1.1,
      clearcoat: 1.0,
    });

    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x262932,
      metalness: 0.92,
      roughness: 0.22,
    });

    const silverRimMat = new THREE.MeshStandardMaterial({
      color: 0xd9dde6,
      metalness: 0.95,
      roughness: 0.14,
    });

    // =========================================================================
    // 1. HERO 3D CINEMA LENS + DETACHABLE ANIMATED 3D LENS CAP ("3D CAP")
    // =========================================================================
    const lensAssembly = new THREE.Group();
    lensAssembly.rotation.set(0.28, -0.45, 0.12);
    masterRig.add(lensAssembly);

    // Outer lens barrel
    const outerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(1.58, 1.48, 1.35, 64, 1, true),
      titaniumMat
    );
    outerBarrel.rotation.x = Math.PI / 2;
    lensAssembly.add(outerBarrel);

    // Machined silver grip rings
    const frontRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.58, 0.045, 24, 96),
      silverRimMat
    );
    frontRim.position.z = 0.67;
    lensAssembly.add(frontRim);

    const midRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.54, 0.032, 20, 96),
      silverRimMat
    );
    midRim.position.z = 0.18;
    lensAssembly.add(midRim);

    // Convex refractive front optical glass element
    const frontOptic = new THREE.Mesh(
      new THREE.SphereGeometry(1.48, 48, 32, 0, Math.PI * 2, 0, 0.62),
      liquidGlassMat
    );
    frontOptic.rotation.x = Math.PI / 2;
    frontOptic.position.z = -0.35;
    lensAssembly.add(frontOptic);

    // Animated iris aperture blades inside the lens
    const irisGroup = new THREE.Group();
    irisGroup.position.z = 0.15;
    lensAssembly.add(irisGroup);
    const irisBlades = [];
    const bladeCount = 8;
    const bladeGeo = new THREE.BoxGeometry(0.82, 0.34, 0.03);
    for (let i = 0; i < bladeCount; i += 1) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const bladeHolder = new THREE.Group();
      bladeHolder.rotation.z = angle;
      const blade = new THREE.Mesh(bladeGeo, titaniumMat);
      blade.position.set(0.62, 0.22, 0);
      blade.rotation.z = 0.42;
      bladeHolder.add(blade);
      irisGroup.add(bladeHolder);
      irisBlades.push(blade);
    }

    // Floating Animated 3D Lens Cap ("3D Cap") hovering in front of lens
    const lensCapGroup = new THREE.Group();
    lensCapGroup.position.set(0, 0, 1.55);
    lensAssembly.add(lensCapGroup);

    const capRim = new THREE.Mesh(
      new THREE.CylinderGeometry(1.62, 1.62, 0.24, 64),
      liquidGlassMat
    );
    capRim.rotation.x = Math.PI / 2;
    lensCapGroup.add(capRim);

    const capOuterRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.04, 24, 96),
      silverRimMat
    );
    capOuterRing.position.z = 0.1;
    lensCapGroup.add(capOuterRing);

    const capInnerBadge = new THREE.Mesh(
      new THREE.TorusGeometry(0.58, 0.025, 18, 64),
      silverRimMat
    );
    capInnerBadge.position.z = 0.13;
    lensCapGroup.add(capInnerBadge);

    // =========================================================================
    // 2. ORBITING 3D LIQUID GLASS CAPSULES ("3D CAPS") & KEYFRAME PRISMS
    // =========================================================================
    const floatingItems = [];
    const capsuleSpecs = [
      { pos: [-5.7, 2.35, -2.0], scale: 0.9, rot: [0.6, 0.4, 0.8], speed: 0.55, tinted: false },
      { pos: [4.65, 2.45, -1.0], scale: 0.72, rot: [-0.4, 0.7, 0.3], speed: 0.72, tinted: true },
      { pos: [4.35, -2.35, -0.8], scale: 0.82, rot: [0.8, -0.3, 0.5], speed: 0.62, tinted: false },
      { pos: [-5.8, -2.15, -2.4], scale: 1.0, rot: [0.3, 0.8, -0.4], speed: 0.48, tinted: true },
      { pos: [0.15, 3.05, -2.6], scale: 0.62, rot: [0.5, -0.5, 1.1], speed: 0.82, tinted: false },
      { pos: [0.35, -2.75, -1.9], scale: 0.74, rot: [-0.6, 0.3, 0.7], speed: 0.65, tinted: false },
    ];

    capsuleSpecs.forEach((spec, idx) => {
      const capGeo = new THREE.CapsuleGeometry(0.38, 0.85, 18, 36);
      const mesh = new THREE.Mesh(
        capGeo,
        spec.tinted ? tintedGlassMat : liquidGlassMat
      );
      mesh.position.set(...spec.pos);
      mesh.scale.setScalar(spec.scale);
      mesh.rotation.set(...spec.rot);
      scene.add(mesh);

      // Sleek metallic equatorial ring on every alternate 3D capsule
      if (idx % 2 === 0) {
        const collar = new THREE.Mesh(
          new THREE.TorusGeometry(0.41, 0.022, 16, 48),
          silverRimMat
        );
        collar.rotation.x = Math.PI / 2;
        mesh.add(collar);
      }

      floatingItems.push({
        mesh,
        basePos: new THREE.Vector3(...spec.pos),
        baseRot: new THREE.Euler(...spec.rot),
        speed: spec.speed,
        phase: idx * 1.15,
      });
    });

    // Floating chamfered 3D Keyframe Diamonds
    const diamondGeo = new THREE.OctahedronGeometry(0.32, 0);
    const diamondSpecs = [
      [0.45, 0.55, -1.2],
      [1.45, -1.85, 0.3],
      [0.65, 2.35, -1.5],
    ];
    diamondSpecs.forEach((pos, idx) => {
      const diamond = new THREE.Mesh(diamondGeo, liquidGlassMat);
      diamond.position.set(...pos);
      scene.add(diamond);
      floatingItems.push({
        mesh: diamond,
        basePos: new THREE.Vector3(...pos),
        baseRot: new THREE.Euler(0.3, 0.5, 0.2),
        speed: 0.9 + idx * 0.15,
        phase: idx * 2.1 + 0.5,
      });
    });

    // Pointer & Scroll state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      // Adapt material tint smoothly for Obsidian vs Frost theme
      const isFrost = themeRef.current === 'frost';
      titaniumMat.color.lerp(
        new THREE.Color(isFrost ? 0x8e95a5 : 0x222630),
        0.06
      );
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        isFrost ? 1.05 : 1.2,
        0.06
      );

      // Smooth pointer spring
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      // Responsive rig shift for mobile vs desktop
      const isMobile = window.innerWidth < 900;
      const targetRigX = (isMobile ? 0.2 : 2.55) - scrollProgress * 4.4 + pointer.x * 0.35;
      const targetRigY = (isMobile ? 1.2 : 0.25) - scrollProgress * 1.15 - pointer.y * 0.28;
      masterRig.position.x += (targetRigX - masterRig.position.x) * 0.05;
      masterRig.position.y += (targetRigY - masterRig.position.y) * 0.05;
      masterRig.position.z = -1.1 - scrollProgress * 3.8;

      // Subtle depth fade below hero so typography remains razor-sharp
      const heroBlend = Math.min(scrollProgress * 4.5, 1);
      container.style.opacity = String(1 - heroBlend * 0.56);

      // Lens assembly smooth breathing + scroll rotation
      lensAssembly.rotation.y =
        -0.42 + pointer.x * 0.38 + scrollProgress * 1.45 + Math.sin(t * 0.45) * 0.08;
      lensAssembly.rotation.x =
        0.26 + pointer.y * 0.25 + Math.cos(t * 0.38) * 0.06;

      // Detachable 3D Lens Cap floats & orbits cleanly away as you scroll
      const capSeparation = 1.42 + Math.sin(t * 0.9) * 0.14 + scrollProgress * 1.15;
      lensCapGroup.position.z = capSeparation;
      lensCapGroup.position.y = Math.sin(t * 0.7) * 0.08 + scrollProgress * 0.35;
      lensCapGroup.rotation.z = t * 0.18 + scrollProgress * 1.2;

      // Iris aperture blades breathe gently
      const apertureAngle = 0.36 + Math.sin(t * 0.85 + scrollProgress * 4) * 0.12;
      irisBlades.forEach((blade) => {
        blade.rotation.z = apertureAngle;
      });

      // Orbiting 3D Liquid Glass Capsules & Prisms
      floatingItems.forEach((item) => {
        const floatY = Math.sin(t * item.speed + item.phase) * 0.32;
        const floatX = Math.cos(t * item.speed * 0.7 + item.phase) * 0.22;
        item.mesh.position.x =
          item.basePos.x + floatX + pointer.x * (0.28 / (Math.abs(item.basePos.z) + 1));
        item.mesh.position.y =
          item.basePos.y + floatY - pointer.y * (0.24 / (Math.abs(item.basePos.z) + 1)) + scrollProgress * 1.4;
        item.mesh.rotation.x = item.baseRot.x + t * 0.22 * item.speed;
        item.mesh.rotation.y = item.baseRot.y + t * 0.28 * item.speed + scrollProgress * 1.1;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      pmremGenerator.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="scene-3d-canvas" aria-hidden="true" />;
}
