// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// Camera
const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(5, 4, 6);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Controls
const controls = new THREE.OrbitControls(camera, renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.4));

const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7);
light.castShadow = true;
scene.add(light);

// Floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x333333 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Materials
const ceramic = new THREE.MeshStandardMaterial({ color: 0xffffff });
const pipeMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa, metalness: 0.8 });

// Toilet bowl
const bowl = new THREE.Mesh(
  new THREE.CylinderGeometry(0.9, 1.1, 1.2, 32),
  ceramic
);
bowl.position.y = 0.6;
scene.add(bowl);

// Tank
const tank = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 1.2, 0.6),
  ceramic
);
tank.position.set(0, 2.2, -0.8);
scene.add(tank);

// Pipe
const pipe = new THREE.Mesh(
  new THREE.CylinderGeometry(0.07, 0.07, 1.5, 16),
  pipeMat
);
pipe.position.set(0, 1.2, -0.3);
scene.add(pipe);

// Animate
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
