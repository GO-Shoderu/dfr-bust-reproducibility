interface AnomalyGaugeProps {
  score: number;
  threshold: number;
  size?: number;
}

export function AnomalyGauge({ score, threshold, size = 140 }: AnomalyGaugeProps) {
  const percentage = (score / 100) * 180; // 180 degrees for semi-circle
  const rotation = -90 + percentage; // Start from left (-90deg)
  
  const getColor = () => {
    if (score >= threshold) return '#ef4444'; // red
    if (score >= threshold - 20) return '#f59e0b'; // amber
    return '#22c55e'; // green
  };

  const circumference = 2 * Math.PI * 50;
  const dashOffset = circumference - (percentage / 180) * (circumference / 2);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="transform -rotate-90">
        {/* Background arc */}
        <path
          d="M 10 60 A 50 50 0 0 1 110 60"
          fill="none"
          stroke="#1f2937"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Threshold marker */}
        <circle
          cx={10 + 50 + 50 * Math.cos((threshold / 100 * 180 - 90) * Math.PI / 180)}
          cy={60 + 50 * Math.sin((threshold / 100 * 180 - 90) * Math.PI / 180)}
          r="3"
          fill="#fbbf24"
        />
        {/* Score arc */}
        <path
          d="M 10 60 A 50 50 0 0 1 110 60"
          fill="none"
          stroke={getColor()}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${(percentage / 180) * (circumference / 2)} ${circumference}`}
          className="transition-all duration-1000"
        />
      </svg>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center mt-4">
        <div className="text-3xl" style={{ color: getColor() }}>{score}</div>
        <div className="text-xs text-gray-400">Anomaly Score</div>
        <div className="text-xs text-gray-500 mt-1">Threshold: {threshold}</div>
      </div>
    </div>
  );
}
