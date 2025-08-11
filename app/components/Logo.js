'use client';

export default function Logo({ size = 'normal' }) {
  const sizeClasses = {
    small: 'w-8 h-8',
    normal: 'w-10 h-10',
    large: 'w-16 h-16'
  };

  return (
    <div className="flex items-center">
      <div className={`${sizeClasses[size]} mr-3 relative`}>
        {/* EcoPulse Logo SVG */}
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Green leaf */}
          <path
            d="M50 150 Q50 50 150 50 Q150 100 100 150 Q75 125 50 150"
            fill="#7CB342"
            className="drop-shadow-md"
          />
          
          {/* Pulse line */}
          <path
            d="M30 120 L50 120 L60 100 L70 140 L80 80 L90 130 L100 110 L110 120 L170 120"
            stroke="#2196F3"
            strokeWidth="3"
            fill="none"
            className="drop-shadow-sm"
          />
          
          {/* Small pulse dots */}
          <circle cx="60" cy="100" r="2" fill="#2196F3" />
          <circle cx="80" cy="80" r="2" fill="#2196F3" />
          <circle cx="100" cy="110" r="2" fill="#2196F3" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-bold text-gray-800 leading-tight text-lg">EcoPulse</span>
        <span className="text-sm text-gray-600 leading-tight">Insight</span>
      </div>
    </div>
  );
}
