import * as THREE from 'three';

export class Camera {
    constructor(renderer) {
        this.renderer = renderer;
        this.instance = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
        this.instance.position.set(0, 5, 10);
    }

    update(targetMesh) {
        // Basic follow logic
        const idealOffset = new THREE.Vector3(0, 5, 10);
        idealOffset.applyQuaternion(targetMesh.quaternion);
        idealOffset.add(targetMesh.position);

        this.instance.position.lerp(idealOffset, 0.1);
        this.instance.lookAt(targetMesh.position);
    }

    onResize() {
        this.instance.aspect = window.innerWidth / window.innerHeight;
        this.instance.updateProjectionMatrix();
    }
}
