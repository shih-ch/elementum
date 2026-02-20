import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { CAT_COLORS } from '../data/constants.js';

export default function OrbitalViewer({ element }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const w = container.clientWidth, h = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Generate orbital point cloud based on element's block type
    const block = element.bl;
    const points = [];
    const colors = [];
    const count = 3000;
    const baseColor = new THREE.Color(CAT_COLORS[element.cat].bg);

    for (let i = 0; i < count; i++) {
      let x, y, z, prob;
      if (block === "s") {
        const r = (Math.random() ** 0.5) * 2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
        prob = Math.exp(-r * 1.5);
      } else if (block === "p") {
        const r = (Math.random() ** 0.4) * 2.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        prob = Math.cos(phi) ** 2 * Math.exp(-r * 0.8);
        x = r * Math.sin(phi) * Math.cos(theta);
        y = r * Math.sin(phi) * Math.sin(theta);
        z = r * Math.cos(phi);
      } else if (block === "d") {
        const r = (Math.random() ** 0.4) * 2.8;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const sinP = Math.sin(phi), cosP = Math.cos(phi);
        prob = (sinP ** 2 * cosP ** 2) * Math.exp(-r * 0.6);
        x = r * sinP * Math.cos(theta);
        y = r * sinP * Math.sin(theta);
        z = r * cosP;
      } else { // f block
        const r = (Math.random() ** 0.35) * 3;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const sinP = Math.sin(phi), cosP = Math.cos(phi);
        prob = (sinP ** 2 * cosP ** 2 * Math.cos(2 * theta) ** 2) * Math.exp(-r * 0.5);
        x = r * sinP * Math.cos(theta);
        y = r * sinP * Math.sin(theta);
        z = r * cosP;
      }
      if (Math.random() < prob * 2) {
        points.push(x, y, z);
        const brightness = 0.4 + prob * 1.5;
        colors.push(baseColor.r * brightness, baseColor.g * brightness, baseColor.b * brightness);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.04, vertexColors: true, transparent: true,
      opacity: 0.85, sizeAttenuation: true,
    });
    const cloud = new THREE.Points(geo, mat);
    scene.add(cloud);

    // Nucleus
    const nucGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const nucMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
    scene.add(new THREE.Mesh(nucGeo, nucMat));

    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      cloud.rotation.y += 0.008;
      cloud.rotation.x += 0.003;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, [element]);

  return (
    <div ref={mountRef} style={{
      width: "100%", height: 200, borderRadius: 12,
      overflow: "hidden", background: "#00000044",
    }} />
  );
}
