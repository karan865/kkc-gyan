import * as React from 'react';
import { GraduationCap } from 'lucide-react';

interface LogoMarkProps {
  className?: string;
  size?: number;
}

export function LogoMark({ className = '', size = 40 }: LogoMarkProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-full text-white shadow-[0_4px_12px_rgba(109,40,217,0.35)] transition-transform hover:scale-105 ${className}`}
      style={{
        width: size,
        height: size,
        background: 'linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%)',
      }}
      aria-hidden="true"
    >
      <GraduationCap style={{ width: Math.round(size * 0.58), height: Math.round(size * 0.58) }} strokeWidth={2.2} />
    </div>
  );
}
