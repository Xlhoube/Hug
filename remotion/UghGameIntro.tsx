import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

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

  // Rising water silhouette + chopper entrance
  const waterY = interpolate(frame, [0, durationInFrames], [610, 548], { extrapolateRight: 'clamp' });
  const titlePop = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 100 } });
  const titleOpacity = interpolate(frame, [8, 24], [0, 1], { extrapolateRight: 'clamp' });
  const glow = interpolate(frame, [16, 75], [6, 42], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chopperHover = Math.sin(frame * 0.22) * 8;
  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {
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
            const ey = (e.y - frame * e.speed * 1.6 + 720) % 720;
            const ex = e.x + Math.cos(frame * 0.08 + e.id) * 20;
            const op = 0.3 + 0.6 * Math.abs(Math.sin(frame * 0.09 + e.id));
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
              transform: `translateY(${chopperHover}px) scale(${0.8 + 0.25 * titlePop})`,
              opacity: titleOpacity,
              filter: `drop-shadow(0 0 ${glow * 0.6}px rgba(255, 224, 128, 0.85))`
            }}
          >
            <svg viewBox="0 0 120 74" width="210" height="130" fill="none">
              <ellipse cx="60" cy="12" rx="48" ry="6" fill="#9AE854" fillOpacity="0.38" />
              <rect x="14" y="10" width="92" height="4" rx="2" fill="#5CC43E" stroke="#1E110A" strokeWidth="2" />
              <rect x="57" y="6" width="6" height="16" rx="2" fill="#D89B48" stroke="#1E110A" strokeWidth="2" />
              <path d="M22 36 L44 30 L44 48 L22 40 Z" fill="#C98A3E" stroke="#1E110A" strokeWidth="2" />
              <path d="M14 28 L24 34 L22 44 L14 40 Z" fill="#E63928" stroke="#1E110A" strokeWidth="2" />
              <path d="M44 48 L48 24 L76 24 L84 48 Z" stroke="#E5B15E" strokeWidth="4" strokeLinejoin="round" />
              <rect x="42" y="46" width="44" height="6" rx="3" fill="#B87634" stroke="#1E110A" strokeWidth="2" />
              <circle cx="66" cy="30" r="8" fill="#EBB78A" stroke="#1E110A" strokeWidth="2" />
              <rect x="58" y="25" width="16" height="4" rx="1.5" fill="#E63928" />
              <rect x="60" y="38" width="12" height="9" rx="3" fill="#F29B2E" stroke="#1E110A" strokeWidth="2" />
              <path d="M36 60 L88 60 Q98 60 102 52" stroke="#8C521E" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </div>

          <div
            style={{
              marginTop: -8,
              transform: `scale(${0.75 + 0.25 * titlePop})`,
              opacity: titleOpacity,
              fontSize: 132,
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
