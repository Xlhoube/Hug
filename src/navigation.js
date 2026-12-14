function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function computeOffscreenIndicator(
  targetScreen,
  screenW,
  screenH,
  margins = { left: 28, right: 34, top: 76, bottom: 96 }
) {
  const left = Math.min(margins.left ?? 28, screenW * 0.4);
  const right = Math.max(left + 10, screenW - (margins.right ?? 34));
  const top = Math.min(margins.top ?? 76, screenH * 0.4);
  const bottom = Math.max(top + 10, screenH - (margins.bottom ?? 96));

  const tx = Number(targetScreen?.x) || 0;
  const ty = Number(targetScreen?.y) || 0;

  if (tx >= left && tx <= right && ty >= top && ty <= bottom) {
    return { offscreen: false, x: tx, y: ty, angle: 0 };
  }

  const cx = (left + right) * 0.5;
  const cy = (top + bottom) * 0.5;
  const dx = tx - cx;
  const dy = ty - cy;
  const angle = Math.atan2(dy, dx);

  let tMin = Infinity;
  if (dx > 1e-6) tMin = Math.min(tMin, (right - cx) / dx);
  else if (dx < -1e-6) tMin = Math.min(tMin, (left - cx) / dx);

  if (dy > 1e-6) tMin = Math.min(tMin, (bottom - cy) / dy);
  else if (dy < -1e-6) tMin = Math.min(tMin, (top - cy) / dy);

  if (!Number.isFinite(tMin) || tMin <= 0) {
    return { offscreen: true, x: clamp(tx, left, right), y: clamp(ty, top, bottom), angle };
  }

  return {
    offscreen: true,
    x: clamp(cx + dx * tMin, left, right),
    y: clamp(cy + dy * tMin, top, bottom),
    angle
  };
}

export function collectNavigationWaypoints(engine) {
  if (!engine || engine.state !== 'playing' || !engine.level) {
    return [];
  }

  const waypoints = [];
  const platforms = engine.level.platforms || [];
  const choppers = engine.choppers || [];
  const passengers = engine.passengers || [];

  const livingChoppers = choppers.filter((h) => h.alive);
  const anyEmptyChopper = livingChoppers.some((h) => !h.passenger);
  const seenDestPads = new Set();

  // 1. SOS swimming passengers (highest urgency)
  for (const ps of passengers) {
    if (ps.state === 'swimming') {
      waypoints.push({
        kind: 'sos',
        x: ps.x,
        y: ps.y - 16,
        labelPt: 'SOS!',
        labelEn: 'SOS!',
        panic: true,
        priority: 0
      });
    }
  }

  // 2. Active delivery destinations for carried passengers
  for (const h of livingChoppers) {
    if (!h.passenger) continue;
    const toPadId = h.passenger.toPad;
    if (seenDestPads.has(toPadId)) continue;
    const pad = platforms.find((p) => p.padId === toPadId);
    if (!pad) continue;
    seenDestPads.add(toPadId);
    waypoints.push({
      kind: 'destination',
      padId: pad.padId,
      x: pad.x + pad.w * 0.5,
      y: pad.y - 26,
      labelPt: `PARA ${pad.padId}`,
      labelEn: `PAD ${pad.padId}`,
      priority: 1
    });
  }

  // 3. Waiting / entering passengers (shown when any chopper is free, or if panicking)
  for (const ps of passengers) {
    if (ps.state !== 'waiting' && ps.state !== 'entering') continue;
    if (!anyEmptyChopper && !ps.panic) continue;
    waypoints.push({
      kind: 'passenger',
      fromPad: ps.fromPad,
      toPad: ps.toPad,
      x: ps.x,
      y: ps.y - 24,
      panic: Boolean(ps.panic),
      labelPt: `P${ps.fromPad}→${ps.toPad}`,
      labelEn: `P${ps.fromPad}→${ps.toPad}`,
      priority: ps.panic ? 1 : 2
    });
  }

  waypoints.sort((a, b) => a.priority - b.priority);
  return waypoints;
}

export function computeMinimapLayout(worldW, worldH, screenW, screenH, hudBottom = 0) {
  const safeWorldW = Math.max(1, Number(worldW) || 960);
  const safeWorldH = Math.max(1, Number(worldH) || 600);
  const safeScreenW = Math.max(160, Number(screenW) || 960);
  const safeScreenH = Math.max(160, Number(screenH) || 600);

  const w = Math.round(
    clamp(safeScreenW * (safeScreenW < 540 ? 0.34 : 0.18), 106, 184)
  );
  const rawH = Math.round(w * (safeWorldH / safeWorldW));
  const h = Math.round(clamp(rawH, 46, 82));

  const topBase = hudBottom > 0 ? Math.round(hudBottom + 8) : (safeScreenW < 540 ? 84 : 58);
  const y = Math.min(Math.max(topBase, 54), Math.max(54, safeScreenH - h - 92));
  const x = Math.max(10, Math.round(safeScreenW - w - 24));

  return {
    x,
    y,
    w,
    h,
    scaleX: w / safeWorldW,
    scaleY: h / safeWorldH
  };
}
