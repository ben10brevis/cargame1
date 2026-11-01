import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';

export class Vehicle {
    constructor(scene, physics, input) {
        this.scene = scene;
        this.physics = physics;
        this.input = input;
        this.createPhysicsBody();
    }

    createPhysicsBody() {
        const rigidBodyDesc = RAPIER.RigidBodyDesc.dynamic()
            .setTranslation(0.0, 1.0, 0.0);
        this.rigidBody = this.physics.world.createRigidBody(rigidBodyDesc);

        const colliderDesc = RAPIER.ColliderDesc.cuboid(1.0, 0.5, 2.0);
        this.physics.world.createCollider(colliderDesc, this.rigidBody);

        const geometry = new THREE.BoxGeometry(2, 1, 4);
        const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.castShadow = true;
        this.scene.add(this.mesh);
    }

    update(delta) {
        const speed = 20.0;
        const turnSpeed = 5.0;

        let force = new THREE.Vector3(0, 0, 0);
        let torque = new THREE.Vector3(0, 0, 0);

        if (this.input.isPressed('KeyW')) force.z -= speed;
        if (this.input.isPressed('KeyS')) force.z += speed;
        if (this.input.isPressed('KeyA')) torque.y += turnSpeed;
        if (this.input.isPressed('KeyD')) torque.y -= turnSpeed;

        // Apply local forces based on orientation
        force.applyQuaternion(this.mesh.quaternion);

        this.rigidBody.applyImpulse({ x: force.x * delta, y: 0, z: force.z * delta }, true);
        this.rigidBody.applyTorqueImpulse({ x: 0, y: torque.y * delta, z: 0 }, true);

        const position = this.rigidBody.translation();
        const rotation = this.rigidBody.rotation();

        this.mesh.position.set(position.x, position.y, position.z);
        this.mesh.setRotationFromQuaternion(new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w));
    }
}
