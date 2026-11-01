import * as THREE from 'three';

export class World {
    constructor(scene, physics) {
        this.scene = scene;
        this.physics = physics;
        this.createGround();
    }

    createGround() {
        // Add physics collider to ground
        const colliderDesc = RAPIER.ColliderDesc.cuboid(500, 0.1, 500);
        this.physics.world.createCollider(colliderDesc);

        const geometry = new THREE.PlaneGeometry(1000, 1000);
        const material = new THREE.MeshStandardMaterial({ color: 0x333333 });
        this.ground = new THREE.Mesh(geometry, material);
        this.ground.rotation.x = -Math.PI / 2;
        this.ground.receiveShadow = true;
        this.scene.add(this.ground);
    }

    update(delta) {
        // Future: Handle environment updates (weather, etc.)
    }
}
