import * as THREE from 'https://unpkg.com/three@0.154.0/build/three.module.js';

// Escena, cámara y renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// ==========================
// FIGURA 1: CUBO
// ==========================
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
cube.position.x = 0;
scene.add(cube);

// ==========================
// FIGURA 2: ESFERA
// ==========================
const sphereGeometry = new THREE.SphereGeometry(0.7, 32, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.x = 2; // derecha
scene.add(sphere);

// ==========================
// FIGURA 3: CONO
// ==========================
const coneGeometry = new THREE.ConeGeometry(0.6, 1.2, 32);
const coneMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const cone = new THREE.Mesh(coneGeometry, coneMaterial);
cone.position.x = -2; // izquierda
scene.add(cone);

// ==========================
// LUZ
// ==========================
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5).normalize();
scene.add(directionalLight);

// Luz ambiente (mejora visibilidad)
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);

// ==========================
// CÁMARA
// ==========================
camera.position.z = 5;

// ==========================
// ANIMACIÓN
// ==========================
function animate() {
    // Cubo
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // Esfera
    sphere.position.y = Math.sin(Date.now() * 0.002) * 1;
    // Cono
    cone.rotation.x += 0.03;

    renderer.render(scene, camera);
}

// Loop
renderer.setAnimationLoop(animate);

window.addEventListener('resize', () => {

  const width = window.innerWidth;
  const height = window.innerHeight;

  renderer.setSize(width, height);

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

});