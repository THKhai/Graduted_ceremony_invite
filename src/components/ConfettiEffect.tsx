import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export function ConfettiEffect() {
    useEffect(() => {
        const duration = 3000;
        const end = Date.now() + duration;

        const frame = () => {
            // Launch confetti from the left edge
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#bb0000', '#ffffff', '#FFD700', '#0000FF']
            });
            // Launch confetti from the right edge
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#bb0000', '#ffffff', '#FFD700', '#0000FF']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        };

        frame();
    }, []);

    return null;
}
