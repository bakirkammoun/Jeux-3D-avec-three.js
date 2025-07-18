import * as THREE from "three";
import { OrbitControls } from 'jsm/controls/OrbitControls.js';
import { getParticleSystem } from "./Simple-Particle-Effects-main/getParticleSystem.js";

const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(w, h);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.03;

// Effet de particules (fumer)
const smokeEffect = getParticleSystem({
  camera,
  emitter: scene, // Aucun cube (plus d'émetteur)
  parent: scene,
  rate: 50.0,
  texture: 'img/smoke.png', // Assurez-vous que l'image est disponible ou utilisez une URL valide
});

// Lumière hémisphérique
const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
scene.add(hemiLight);

// Fonction d'animation
function animate() {
  requestAnimationFrame(animate);

  // Mise à jour des particules de fumer
  smokeEffect.update(0.005);

  // Rendu de la scène
  renderer.render(scene, camera);

  // Mise à jour des contrôles d'orbite
  controls.update();
}

animate();

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
});
