import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const PARTICLES = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  x: ((i * 73 + 19) % 100) * 9.6,
  y: ((i * 47 + 11) % 100) * 9.6,
  r: 2 + (i % 5) * 1.2,
  speedY: 0.6 + (i % 4) * 0.45,
  driftX: ((i % 2 === 0 ? 1 : -1) * (0.25 + (i % 3) * 0.2)),
  hue: i % 3 === 0 ? '#ffd86b' : i % 3 === 1 ? '#ff9d42' : '#6be8ff'
}));

export const Bros99StudioIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Smooth camera zoom & subtle drift kept inside portrait/landscape safe zone
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateRight: 'clamp'
  });
  const camY = interpolate(frame, [0, durationInFrames], [10, -8], {
    extrapolateRight: 'clamp'
  });

  // Progressive center logo reveal & glow (relaxed 6.0s pace)
  const fadeIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const logoSpring = spring({ frame: frame - 14, fps, config: { damping: 18, stiffness: 55 } });
  const logoOpacity = interpolate(frame, [12, 46], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glowStrength = interpolate(frame, [30, 130], [4, 42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const sweepX = interpolate(frame, [50, 138], [-440, 440], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [52, 92], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 26, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 45%, #23182e 0%, #100c18 65%, #07050c 100%)',
        overflow: 'hidden',
        opacity: fadeIn * fadeOut
      }}
    >
      {/* Smooth camera layer */}
      <AbsoluteFill
        style={{
          transform: `scale(${camScale}) translateY(${camY}px)`,
          transformOrigin: 'center center'
        }}
      >
        {/* Animated SVG Particles (960x960 master canvas) */}
        <svg width="960" height="960" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="brosAura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffb84d" stopOpacity={0.35 * logoOpacity} />
              <stop offset="55%" stopColor="#ff6d2e" stopOpacity={0.12 * logoOpacity} />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="480" cy="480" r={150 + glowStrength * 4.2} fill="url(#brosAura)" />
          {PARTICLES.map((p) => {
            const py = (p.y - frame * p.speedY * 0.75 + 960) % 960;
            const px = p.x + Math.sin(frame * 0.035 + p.id) * 18 * p.driftX;
            const op = 0.25 + 0.55 * Math.abs(Math.sin(frame * 0.04 + p.id));
            return (
              <circle key={p.id} cx={px} cy={py} r={p.r} fill={p.hue} opacity={op} />
            );
          })}
        </svg>

        {/* Centered BROS99 Studio Logo sized for 400x500 cross-aspect safe zone */}
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            fontFamily: 'Trebuchet MS, Segoe UI, sans-serif'
          }}
        >
          <div
            style={{
              position: 'relative',
              transform: `scale(${0.84 + 0.16 * logoSpring})`,
              opacity: logoOpacity,
              padding: '16px 34px',
              borderRadius: 18,
              border: '3px solid rgba(255, 206, 102, 0.7)',
              background: 'linear-gradient(180deg, rgba(42,29,56,0.82), rgba(18,12,26,0.9))',
              boxShadow: `0 0 ${glowStrength}px rgba(255, 184, 77, 0.72), inset 0 0 ${glowStrength * 0.5}px rgba(255, 224, 130, 0.35)`,
              overflow: 'hidden'
            }}
          >
            {/* Progressive diagonal light sweep */}
            <div
              style={{
                position: 'absolute',
                top: -40,
                left: '50%',
                width: 80,
                height: 220,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
                transform: `translateX(${sweepX}px) rotate(22deg)`,
                pointerEvents: 'none'
              }}
            />
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                letterSpacing: '0.12em',
                background: 'linear-gradient(180deg, #fff5c2 0%, #ffbe4d 52%, #e86b24 100%)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                filter: `drop-shadow(0 0 ${glowStrength * 0.55}px rgba(255, 190, 77, 0.85))`
              }}
            >
              BROS99
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              opacity: subOpacity,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.26em',
              color: '#e5d4b8',
              textTransform: 'uppercase',
              textShadow: `0 0 ${glowStrength * 0.35}px rgba(255, 190, 77, 0.6)`
            }}
          >
            GAME STUDIO PRESENTS
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
