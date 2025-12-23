import React from 'react';

interface ProgressCircleProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  completed?: boolean;
}

export function ProgressCircle({
  progress,
  size = 120,
  strokeWidth = 5,
  label,
  completed = false,
}: ProgressCircleProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const centerX = size / 2;
  const centerY = size / 2;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
          style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.05))' }}
        >
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200"
          />
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={completed ? 'text-green-600' : 'text-blue-600'}
            style={{
              transition: 'stroke-dashoffset 0.5s ease-in-out',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">{progress}%</div>
            {completed && (
              <div className="text-xs text-green-600 font-semibold mt-0.5">Completo</div>
            )}
          </div>
        </div>
      </div>
      {label && (
        <p className="text-xs font-medium text-gray-700 text-center max-w-[120px]">
          {label}
        </p>
      )}
    </div>
  );
}
