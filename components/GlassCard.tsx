
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple';
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', glowColor = 'blue' }) => {
  const glowClass = glowColor === 'blue' 
    ? 'hover:shadow-glow-blue' 
    : 'hover:shadow-glow-purple';

  return (
    <div
      className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-4xl p-6 transition-all duration-300 ease-in-out hover:-translate-y-2 ${glowClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
