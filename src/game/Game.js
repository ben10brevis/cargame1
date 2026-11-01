import * as THREE from 'three';
import { Physics } from './Physics.js';
import { World } from './World.js';
import { Camera } from './Camera.js';
import { Vehicle } from './Vehicle.js';
import { Input } from '../systems/Input.js';

export class Game {
    constructor() {
        this.container = document.getElementById('game-container');
        this.loadingScreen = document.getElementById('loading-screen');
        this.progressBar = document.getElementById('progress-bar');

        this.scene = new THREE.Scene();
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.clock = new THREE.Clock();
        this.physics = new Physics();
        this.input = new Input();

        this.assetsLoaded = false;
    }

    async init() {
        await this.physics.init();
        this.setupRenderer();
        this.setupLights();

        this.world = new World(this.scene, this.physics);
        this.camera = new Camera(this.renderer);
        this.playerVehicle = new Vehicle(this.scene, this.physics, this.input);

        await this.loadAssets();

        this.hideLoadingScreen();
        this.animate();

        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupRenderer() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ReinhardToneMapping;
        this.renderer.toneMappingExposure = 1.5;
        this.container.appendChild(this.renderer.domElement);
    }

    setupLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
        sunLight.position.set(100, 100, 50);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        sunLight.shadow.camera.near = 0.5;
        sunLight.shadow.camera.far = 500;
        sunLight.shadow.camera.left = -100;
        sunLight.shadow.camera.right = 100;
        sunLight.shadow.camera.top = 100;
        sunLight.shadow.camera.bottom = -100;
        this.scene.add(sunLight);
    }

    async loadAssets() {
        // Placeholder for asset loading
        for (let i = 0; i <= 100; i += 10) {
            this.progressBar.style.width = `${i}%`;
            await new Promise(resolve => setTimeout(resolve, 50));
        }
        this.assetsLoaded = true;
    }

    hideLoadingScreen() {
        this.loadingScreen.style.opacity = '0';
        setTimeout(() => {
            this.loadingScreen.classList.add('hidden');
            document.getElementById('main-menu').classList.remove('hidden');
        }, 500);
    }

    onWindowResize() {
        this.camera.onResize();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const delta = this.clock.getDelta();

        this.physics.update(delta);
        this.playerVehicle.update(delta);
        this.camera.update(this.playerVehicle.mesh);
        this.world.update(delta);

        this.renderer.render(this.scene, this.camera.instance);
    }
}
