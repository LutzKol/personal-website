// Generate realistic crypto-style chart path data

export function generateChartPath(
  width: number,
  height: number,
  points: number = 50,
  trend: 'up' | 'down' | 'volatile' = 'volatile',
  seed: number = Math.random()
): string {
  const data: [number, number][] = [];
  let y = height / 2;

  // Simple seeded random for consistent paths
  const seededRandom = (s: number) => {
    const x = Math.sin(s * 9999) * 10000;
    return x - Math.floor(x);
  };

  for (let i = 0; i <= points; i++) {
    const x = (i / points) * width;

    // Add randomness with trend bias
    const randomValue = seededRandom(seed + i);
    const change = (randomValue - 0.5) * (height * 0.2);

    // Apply trend bias
    let trendBias = 0;
    if (trend === 'up') trendBias = -1.5;
    else if (trend === 'down') trendBias = 1.5;
    else trendBias = (randomValue - 0.5) * 2;

    y = Math.max(30, Math.min(height - 30, y + change + trendBias));
    data.push([x, y]);
  }

  return smoothPath(data);
}

function smoothPath(points: [number, number][]): string {
  if (points.length < 2) return '';

  let d = `M ${points[0][0]} ${points[0][1]}`;

  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i];
    const [prevX, prevY] = points[i - 1];

    // Use quadratic bezier curves for smooth lines
    const cpX = (prevX + x) / 2;
    const cpY = (prevY + y) / 2;

    d += ` Q ${prevX} ${prevY} ${cpX} ${cpY}`;
  }

  // End at the last point
  const [lastX, lastY] = points[points.length - 1];
  d += ` L ${lastX} ${lastY}`;

  return d;
}

// Chart configurations for the animation
export const chartConfigs = [
  { color: '#3b82f6', delay: 0, duration: 3, trend: 'up' as const, seed: 1 },
  { color: '#8b5cf6', delay: 0.5, duration: 3.5, trend: 'down' as const, seed: 2 },
  { color: '#06b6d4', delay: 1, duration: 2.5, trend: 'up' as const, seed: 3 },
  { color: '#6366f1', delay: 1.5, duration: 3, trend: 'volatile' as const, seed: 4 },
];
