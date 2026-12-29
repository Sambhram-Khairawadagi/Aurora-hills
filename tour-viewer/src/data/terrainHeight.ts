/**
 * Illustrative terrain height field for The Aurora Hills (Dharwad).
 *
 * SOURCE & ACCURACY NOTE:
 * No calibrated DGPS/DEM elevation survey (e.g. GeoTIFF/DXF contours) was supplied.
 * This heightfield models the broad visual character observed in actual site photography
 * (drone-1-poster.jpg, oct-panoramic-hillside-plots.jpg, oct-hilltop-water-reservoir-boulevard.jpg):
 *   - Relatively gentle terraced enclave plateau rising subtly toward the south-east ridge
 *   - Flat highway corridor along NH-48 (u ≈ -88)
 *   - Rolling forested Dharwad hillside ridges and agricultural valleys around the perimeter
 *
 * NEVER treat heights returned by this module as legal/engineering survey elevations.
 */

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function getTerrainHeight(u: number, v: number): number {
  // Distance outside the NH-48 flat highway strip
  const distFromNh = Math.abs(u + 88);
  const nhFlatten = smoothstep(8.5, 22, distFromNh);

  // Subtle gentle hillside slope INSIDE the enclave (kept mild so plots/roads stay clean & terraced)
  // Low along the north entrance (v = -36), gently rising south/east toward the ridge
  const insideRise =
    smoothstep(-38, 62, v) * 2.1 +
    smoothstep(-48, 36, u) * 1.15;

  // Compute distance outside the enclave bounding box
  const dx = Math.max(0, u < -56 ? -56 - u : u > 34 ? u - 34 : 0);
  const dz = Math.max(0, v < -44 ? -44 - v : v > 64 ? v - 64 : 0);
  const outsideDist = Math.hypot(dx, dz);
  const outsideBlend = smoothstep(0, 48, outsideDist);

  // Rolling Dharwad hillside undulations outside the enclave
  const hills =
    Math.sin(u * 0.028 + 0.6) * 4.8 +
    Math.cos(v * 0.025 - 0.4) * 4.2 +
    Math.sin((u + v) * 0.042) * 2.4 +
    Math.cos((u - v) * 0.068) * 1.1;

  // Prominent rocky hill ridge behind/east where the overhead water reservoir stands
  const tankRidge =
    Math.exp(-((u - 46) ** 2 / 460 + (v + 24) ** 2 / 480)) * 6.8 +
    Math.exp(-((u - 64) ** 2 / 900 + (v - 28) ** 2 / 1100)) * 7.5;

  // Distant south-west forested hills framing the horizon (matching drone-2-poster.jpg)
  const swRidge =
    Math.exp(-((u + 130) ** 2 / 2600 + (v - 45) ** 2 / 3400)) * 12.0 +
    Math.exp(-((u + 125) ** 2 / 2400 + (v + 78) ** 2 / 2800)) * 10.5;

  // Blend smoothly while keeping the enclave neat and NH-48 level
  const enclaveElevation = insideRise * 0.72;
  const surroundingElevation =
    insideRise * 0.8 +
    Math.max(0, hills + 3.2) * outsideBlend +
    tankRidge +
    swRidge;

  const blended = enclaveElevation * (1 - outsideBlend) + surroundingElevation * outsideBlend;
  return Math.max(0, blended * nhFlatten);
}

/**
 * Returns surface normal approx (unit vector) at local (u, v) for grounding/orientation.
 */
export function getTerrainSlope(u: number, v: number): number {
  const e = 1.5;
  const hx = getTerrainHeight(u + e, v) - getTerrainHeight(u - e, v);
  const hz = getTerrainHeight(u, v + e) - getTerrainHeight(u, v - e);
  return Math.hypot(hx / (2 * e), hz / (2 * e));
}
