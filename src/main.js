import * as THREE from 'three';
import { Game } from './game/Game.js';

window.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    game.init().catch(err => {
        console.error('Failed to initialize game:', err);
        document.getElementById('loading-text').textContent = 'Error loading game. Check console.';
    });
});
