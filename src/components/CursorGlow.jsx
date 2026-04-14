import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from './ThemeContext';

const CursorGlow = () => {
    const { theme, cursorEffect } = useTheme();
    const isDark = theme === 'dark';

    // Refs for high-performance updates
    const mouse = useRef({ x: -100, y: -100 });
    const glowPos = useRef({ x: -100, y: -100 });
    const glowRef = useRef(null);

    // Particle System
    const [_, forceRender] = useState({});
    const particlesRef = useRef([]);
    const spawnQueue = useRef([]);

    // Effect Configurations
    const CONFIGS = {
        confetti: {
            colors: ['#00d2ff', '#00d2ff', '#ffffff'], // Cyan/White
            count: 3,
            size: () => Math.random() * 3 + 1,
            vx: () => (Math.random() - 0.5) * 2.5,
            vy: () => (Math.random() - 0.5) * 2.5,
            gravity: 0.08,
            friction: 0.94,
            decay: () => 0.015 + Math.random() * 0.02,
            rotationForce: 15,
            blendMode: 'normal'
        },
        fire: {
            colors: ['#ff4d00', '#ff9900', '#ff004f', '#222'], // Orange/Red/Smoke
            count: 4,
            size: () => Math.random() * 6 + 4, // Larger
            vx: () => (Math.random() - 0.5) * 1.5,
            vy: () => -Math.random() * 2 - 1, // Upward forcing
            gravity: -0.05, // Float up stronger
            friction: 0.96,
            decay: () => 0.03 + Math.random() * 0.03, // burn fast
            rotationForce: 5,
            blendMode: 'screen' // Additive blending for fire look
        },
        fog: {
            colors: isDark ? ['#333', '#555'] : ['#ccc', '#eee'],
            count: 1, // Sparse
            size: () => Math.random() * 20 + 20, // Huge
            vx: () => (Math.random() - 0.5) * 0.5,
            vy: () => (Math.random() - 0.5) * 0.5,
            gravity: 0,
            friction: 0.99,
            decay: () => 0.005 + Math.random() * 0.005, // very slow fade
            rotationForce: 0.5,
            blendMode: 'normal',
            filter: 'blur(10px)'
        }
    };

    // Burst Logic: Trigger a burst when effect changes
    useEffect(() => {
        // Spawn a burst at current mouse position
        // If mouse position is initial (-100, -100), don't burst off-screen visibly, but fine logic-wise.
        if (mouse.current.x < 0) return;

        const burstCount = 20;
        const config = CONFIGS[cursorEffect] || CONFIGS['confetti'];

        for (let i = 0; i < burstCount; i++) {
            spawnQueue.current.push({
                x: mouse.current.x,
                y: mouse.current.y,
                vx: config.vx() * 2, // Explode faster
                vy: config.vy() * 2,
                size: config.size(),
                color: config.colors[Math.floor(Math.random() * config.colors.length)],
                life: 1,
                decay: config.decay(),
                rotation: Math.random() * 360,
                vr: (Math.random() - 0.5) * config.rotationForce * 2,
                type: cursorEffect
            });
        }
    }, [cursorEffect]);

    // Dynamic Selection Color Injection
    useEffect(() => {
        let selectionColor = '#00d2ff'; // Default Confetti Cyan
        let selectionText = '#ffffff';

        if (cursorEffect === 'fire') {
            selectionColor = '#ff4d00'; // Fire Orange
        } else if (cursorEffect === 'fog') {
            selectionColor = '#777777'; // Fog Gray
        }

        const styleId = 'dynamic-cursor-selection';
        let styleTag = document.getElementById(styleId);

        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = styleId;
            document.head.appendChild(styleTag);
        }

        styleTag.innerHTML = `
            ::selection {
                background-color: ${selectionColor} !important;
                color: ${selectionText} !important;
            }
            ::-moz-selection {
                background-color: ${selectionColor} !important;
                color: ${selectionText} !important;
            }
        `;
    }, [cursorEffect]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            mouse.current = { x: e.clientX, y: e.clientY };

            // Queue particles
            // Use current effect config
            const config = CONFIGS[cursorEffect] || CONFIGS['confetti'];

            for (let i = 0; i < config.count; i++) {
                spawnQueue.current.push({
                    x: e.clientX,
                    y: e.clientY,
                    vx: config.vx(),
                    vy: config.vy(),
                    size: config.size(),
                    color: config.colors[Math.floor(Math.random() * config.colors.length)],
                    life: 1,
                    decay: config.decay(),
                    rotation: Math.random() * 360,
                    vr: (Math.random() - 0.5) * config.rotationForce,
                    type: cursorEffect
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Loop
        let rafId;
        const loop = () => {
            // Glow Follow
            glowPos.current.x += (mouse.current.x - glowPos.current.x) * 0.12;
            glowPos.current.y += (mouse.current.y - glowPos.current.y) * 0.12;

            if (glowRef.current) {
                glowRef.current.style.transform = `translate3d(${glowPos.current.x - 250}px, ${glowPos.current.y - 250}px, 0)`;

                // Dynamic Glow Color based on effect
                if (cursorEffect === 'fire') {
                    glowRef.current.style.background = `radial-gradient(circle, rgba(255, 100, 0, 0.2) 0%, rgba(255, 0, 0, 0) 60%)`;
                } else if (cursorEffect === 'fog') {
                    glowRef.current.style.background = `radial-gradient(circle, rgba(150, 150, 150, 0.1) 0%, rgba(150, 150, 150, 0) 60%)`;
                } else {
                    // Default Confetti (Cyan/Pink)
                    glowRef.current.style.background = isDark
                        ? `radial-gradient(circle, rgba(0, 210, 255, 0.12) 0%, rgba(0, 210, 255, 0) 60%)`
                        : `radial-gradient(circle, rgba(255, 0, 79, 0.06) 0%, rgba(255, 0, 79, 0) 60%)`;
                }
            }

            // Physics
            const config = CONFIGS[cursorEffect] || CONFIGS['confetti'];

            if (spawnQueue.current.length > 0) {
                const toAdd = spawnQueue.current.splice(0, 15);
                particlesRef.current = [...particlesRef.current, ...toAdd].slice(-200);
            }

            particlesRef.current = particlesRef.current.map(p => ({
                ...p,
                x: p.x + p.vx,
                y: p.y + p.vy,
                vx: p.vx * config.friction,
                vy: p.vy + config.gravity,
                rotation: p.rotation + p.vr,
                life: p.life - p.decay,
                alpha: p.life // Simple alpha
            })).filter(p => p.life > 0);

            forceRender({});
            rafId = requestAnimationFrame(loop);
        };

        loop();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, [cursorEffect, theme]); // Re-init on effect change

    const currentConfig = CONFIGS[cursorEffect] || CONFIGS['confetti'];

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {/* Glow Blob */}
            <div
                ref={glowRef}
                className="absolute w-[500px] h-[500px] rounded-full blur-3xl will-change-transform"
                style={{
                    left: 0,
                    top: 0,
                    mixBlendMode: 'screen',
                    transition: 'background 0.5s ease'
                }}
            />

            {/* Particles */}
            {particlesRef.current.map((p, i) => (
                <div
                    key={i}
                    className="absolute"
                    style={{
                        left: p.x,
                        top: p.y,
                        width: p.size,
                        height: p.type === 'confetti' ? p.size * 0.6 : p.size, // Round for fire/fog, Rect for confetti
                        borderRadius: p.type === 'confetti' ? '1px' : '50%',
                        backgroundColor: p.color,
                        opacity: p.alpha,
                        transform: `rotate(${p.rotation}deg)`,
                        boxShadow: p.type === 'fire' ? `0 0 ${p.size * 2}px ${p.color}` : 'none', // Glow for fire
                        mixBlendMode: currentConfig.blendMode,
                        filter: p.type === 'fog' ? 'blur(8px)' : 'none',
                    }}
                />
            ))}
        </div>
    );
};

export default CursorGlow;
