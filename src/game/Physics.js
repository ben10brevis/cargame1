import RAPIER from '@dimforge/rapier3d-compat';

export class Physics {
    constructor() {
        this.world = null;
    }

    async init() {
        await RAPIER.init();
        const gravity = { x: 0.0, y: -9.81, z: 0.0 };
        this.world = new RAPIER.World(gravity);
    }

    update(delta) {
        if (this.world) {
            this.world.step();
        }
    }
}
