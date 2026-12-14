import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

const EMBERS = Array.from({ length: 38 }, (_, i) => ({
  id: i,
  x: ((i * 61 + 23) % 100) * 12.8,
  y: ((i * 37 + 17) % 100) * 7.2,
  size: 2.5 + (i % 4) * 1.4,
  speed: 0.9 + (i % 5) * 0.4,
  color: i % 3 === 0 ? '#ffe484' : i % 3 === 1 ? '#9ae854' : '#6ef2ff'
}));

export const UghGameIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Smooth cinematic camera pan & push-in
  const camScale = interpolate(frame, [0, durationInFrames], [1.08, 1.0], {
    extrapolateRight: 'clamp'
  });
  const camX = interpolate(frame, [0, durationInFrames], [-22, 12], {
    extrapolateRight: 'clamp'
  });

  // Rising water silhouette + icon entrance (relaxed 7.0s pace)
  const waterY = interpolate(frame, [0, durationInFrames], [610, 548], { extrapolateRight: 'clamp' });
  const titlePop = spring({ frame: frame - 18, fps, config: { damping: 16, stiffness: 52 } });
  const titleOpacity = interpolate(frame, [14, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glow = interpolate(frame, [28, 150], [6, 44], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chopperHover = Math.sin(frame * 0.11) * 7;
  const iconTilt = Math.sin(frame * 0.06) * 1.4;
  const iconSheenX = interpolate(frame, [52, 148], [-280, 320], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeIn = interpolate(frame, [0, 22], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 26, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #ff8d47 0%, #ffc873 52%, #ffe9b8 100%)',
        overflow: 'hidden',
        opacity: fadeIn * fadeOut
      }}
    >
      <AbsoluteFill
        style={{
          transform: `scale(${camScale}) translateX(${camX}px)`,
          transformOrigin: 'center center'
        }}
      >
        {/* Prehistoric Sunset Canyon, Rising Water & SVG Particles */}
        <svg width="1280" height="720" style={{ position: 'absolute', inset: 0 }}>
          <defs>
            <radialGradient id="sunHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7c2" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#ffd26b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ff9442" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="640" cy="310" r={175 + glow * 2.5} fill="url(#sunHalo)" />
          <polygon points="-40,720 220,310 470,720" fill="#a85c3a" />
          <polygon points="320,720 640,260 960,720" fill="#8f4a2e" />
          <polygon points="760,720 1050,330 1340,720" fill="#783c26" />

          {/* Rising turquoise flood waves */}
          <rect x="-40" y={waterY} width="1360" height="240" fill="#1e8a9c" opacity="0.88" />
          <rect x="-40" y={waterY} width="1360" height="10" fill="#c9fbff" opacity="0.78" />

          {/* Floating Prehistoric Embers / Leaves / Water Sparkles */}
          {EMBERS.map((e) => {
            const ey = (e.y - frame * e.speed * 0.85 + 720) % 720;
            const ex = e.x + Math.cos(frame * 0.045 + e.id) * 20;
            const op = 0.3 + 0.6 * Math.abs(Math.sin(frame * 0.05 + e.id));
            return <circle key={e.id} cx={ex} cy={ey} r={e.size} fill={e.color} opacity={op} />;
          })}
        </svg>

        {/* Centered UGH! Game Emblem & Bamboo Pedal-Copter */}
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
              width: 248,
              height: 248,
              borderRadius: 48,
              overflow: 'hidden',
              border: '5px solid #ffe08a',
              transform: `translateY(${chopperHover}px) scale(${0.78 + 0.22 * titlePop}) rotate(${iconTilt}deg)`,
              opacity: titleOpacity,
              boxShadow: `0 18px 48px rgba(40, 18, 4, 0.72), 0 0 ${glow}px rgba(255, 214, 102, 0.9)`
            }}
          >
            <Img
              src={staticFile('icon-512.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: -40,
                left: '50%',
                width: 90,
                height: 340,
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent)',
                transform: `translateX(${iconSheenX}px) rotate(22deg)`,
                pointerEvents: 'none'
              }}
            />
          </div>

          <div
            style={{
              marginTop: 14,
              transform: `scale(${0.75 + 0.25 * titlePop})`,
              opacity: titleOpacity,
              fontSize: 118,
              fontWeight: 900,
              letterSpacing: '0.08em',
              lineHeight: 0.92,
              background: 'linear-gradient(180deg, #fff6b8 0%, #f8b739 55%, #cf6512 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              filter: `drop-shadow(0 6px 0 #592606) drop-shadow(0 0 ${glow}px rgba(255, 214, 102, 0.9))`
            }}
          >
            UGH!
          </div>

          <div
            style={{
              marginTop: 10,
              opacity: titleOpacity,
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: '0.28em',
              color: '#fff6de',
              textTransform: 'uppercase',
              textShadow: '0 3px 8px rgba(32, 16, 6, 0.85)'
            }}
          >
            RESGATE PRÉ-HISTÓRICO
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
