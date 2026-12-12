import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * HeroThreeCanvas
 * High-performance, lightweight Three.js 3D visualization.
 * Renders an elegant financial/legal geometric lattice with orbiting nodes and
 * ambient particles in Deep Teal (#003B46) and Turquoise (#13A6A6).
 * Features mouse parallax, smooth rotational physics, and strict cleanup.
 */
export default function HeroThreeCanvas({ className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all 3D objects for coordinated rotation
    const group = new THREE.Group();
    scene.add(group);

    // 1. Central Geometric Polyhedron (Icosahedron wireframe)
    const icosahedronGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const icosahedronMat = new THREE.MeshBasicMaterial({
      color: 0x13a6a6,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const icosahedron = new THREE.Mesh(icosahedronGeo, icosahedronMat);
    group.add(icosahedron);

    // 2. Inner Golden Ratio Core (Dodecahedron)
    const dodecahedronGeo = new THREE.DodecahedronGeometry(2.4, 0);
    const dodecahedronMat = new THREE.MeshBasicMaterial({
      color: 0xe7f3f2,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const dodecahedron = new THREE.Mesh(dodecahedronGeo, dodecahedronMat);
    group.add(dodecahedron);

    // 3. Orbiting Data Vertices / Nodes
    const vertices = icosahedronGeo.attributes.position.array;
    const vertexPointsGeo = new THREE.BufferGeometry();
    vertexPointsGeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));

    const vertexPointsMat = new THREE.PointsMaterial({
      color: 0x13a6a6,
      size: 0.28,
      transparent: true,
      opacity: 0.85,
    });
    const vertexPoints = new THREE.Points(vertexPointsGeo, vertexPointsMat);
    group.add(vertexPoints);

    // 4. Ambient Floating Field Particles (representing corporate financial nodes)
    const particleCount = 75;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 24;
      particlePositions[i + 1] = (Math.random() - 0.5) * 18;
      particlePositions[i + 2] = (Math.random() - 0.5) * 16;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe7f3f2,
      size: 0.12,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Interaction Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      mouseX = (x / rect.width) * 1.5;
      mouseY = (y / rect.height) * 1.5;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse follow interpolation
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      // Rotate groups
      group.rotation.y = elapsedTime * 0.15 + targetX;
      group.rotation.x = Math.sin(elapsedTime * 0.1) * 0.2 + targetY * 0.5;

      // Inner core counter-rotation
      dodecahedron.rotation.y = -elapsedTime * 0.25;
      dodecahedron.rotation.z = elapsedTime * 0.12;

      // Subtle particle float
      particles.rotation.y = elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up Three.js resources on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      icosahedronGeo.dispose();
      icosahedronMat.dispose();
      dodecahedronGeo.dispose();
      dodecahedronMat.dispose();
      vertexPointsGeo.dispose();
      vertexPointsMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}

