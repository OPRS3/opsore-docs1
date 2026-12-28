import {
	AmbientLight,
	DirectionalLight,
	ExtrudeGeometry,
	Group,
	Mesh,
	MeshStandardMaterial,
	PerspectiveCamera,
	Scene,
	Shape,
	WebGLRenderer,
} from 'three';

/** A square with rounded corners, extruded into a thin slab. */
function slabGeometry(size: number, radius: number, depth: number) {
	const h = size / 2;
	const shape = new Shape();
	shape.moveTo(-h + radius, -h);
	shape.lineTo(h - radius, -h);
	shape.quadraticCurveTo(h, -h, h, -h + radius);
	shape.lineTo(h, h - radius);
	shape.quadraticCurveTo(h, h, h - radius, h);
	shape.lineTo(-h + radius, h);
	shape.quadraticCurveTo(-h, h, -h, h - radius);
	shape.lineTo(-h, -h + radius);
	shape.quadraticCurveTo(-h, -h, -h + radius, -h);
	const geometry = new ExtrudeGeometry(shape, {
		depth,
		bevelEnabled: true,
		bevelSize: 0.05,
		bevelThickness: 0.05,
		bevelSegments: 4,
		curveSegments: 12,
	});
	geometry.center();
	// Lay it flat, with a corner towards the viewer like the logo.
	geometry.rotateX(-Math.PI / 2);
	geometry.rotateY(Math.PI / 4);
	return geometry;
}

/** Three floating layers, echoing the Opsore logo. Throws if WebGL is unavailable. */
export function startHeroScene(container: HTMLElement) {
	const renderer = new WebGLRenderer({ alpha: true, antialias: true });
	renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
	container.append(renderer.domElement);

	const scene = new Scene();
	const camera = new PerspectiveCamera(35, 1, 0.1, 50);

	scene.add(new AmbientLight(0xffffff, 1.6));
	const key = new DirectionalLight(0xffffff, 2.6);
	key.position.set(3, 6, 4);
	const rim = new DirectionalLight(0xa9a8f2, 2);
	rim.position.set(-5, 1, -2);
	scene.add(key, rim);

	const stack = new Group();
	const geometry = slabGeometry(2.1, 0.32, 0.16);
	const layers = [0x5148e5, 0xa9a8f2, 0xf9f9fe].map((color, i) => {
		const mesh = new Mesh(geometry, new MeshStandardMaterial({ color, roughness: 0.35 }));
		mesh.position.y = (i - 1) * 0.72;
		stack.add(mesh);
		return mesh;
	});
	scene.add(stack);

	const resize = () => {
		const { clientWidth: width, clientHeight: height } = container;
		if (!width || !height) return;
		camera.aspect = width / height;
		// Step back when the area is narrow so the layers never get cut off.
		const distance = 7.2 / Math.min(1, camera.aspect);
		camera.position.set(0, distance * 0.5, distance * 0.866);
		camera.lookAt(0, 0, 0);
		camera.updateProjectionMatrix();
		renderer.setSize(width, height);
		renderer.render(scene, camera);
	};
	new ResizeObserver(resize).observe(container);
	resize();

	let pointerX = 0;
	let pointerY = 0;
	addEventListener(
		'pointermove',
		(event) => {
			pointerX = (event.clientX / innerWidth) * 2 - 1;
			pointerY = (event.clientY / innerHeight) * 2 - 1;
		},
		{ passive: true },
	);

	const render = (time: number) => {
		const t = time / 1000;
		stack.rotation.y += (Math.sin(t * 0.35) * 0.25 + pointerX * 0.45 - stack.rotation.y) * 0.05;
		stack.rotation.x += (pointerY * 0.18 - stack.rotation.x) * 0.05;
		layers.forEach((layer, i) => {
			layer.position.y = (i - 1) * 0.72 + Math.sin(t * 1.1 + i * 0.9) * 0.09;
		});
		renderer.render(scene, camera);
	};

	// Draw only while the hero is on screen, to save battery.
	new IntersectionObserver(([entry]) => {
		renderer.setAnimationLoop(entry.isIntersecting ? render : null);
	}).observe(container);

	renderer.domElement.classList.add('is-ready');
}
