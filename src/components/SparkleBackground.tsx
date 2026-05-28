import React, { useEffect, useState } from 'react';
import { SparkleItem } from '../types';

export default function SparkleBackground() {
  const [sparkles, setSparkles] = useState<SparkleItem[]>([]);

  useEffect(() => {
    // Generate a fixed set of sparkles to avoid infinite generation or re-renders
    const items: SparkleItem[] = Array.from({ length: 30 }).map((_, i) => ({
      id: `sp-${i}`,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 6 + 2}px`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 6 + 4}s`
    }));
    setSparkles(items);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft moving background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fff5f7] via-[#fce4ec] to-[#f3e5f5] opacity-90 animate-gradient-slow bg-[size:400%_400%]" />
      
      {/* Floating Sparkles, Hearts, and Bokeh */}
      {sparkles.map((sparkle, idx) => {
        const isHeart = idx % 6 === 0;
        const isBlossom = idx % 6 === 1;

        if (isHeart) {
          return (
            <div
              key={sparkle.id}
              className="absolute text-pink-baby/40 text-xs select-none pointer-events-none animate-sparkle-float drop-shadow-[0_1px_3px_rgba(255,182,193,0.5)]"
              style={{
                top: sparkle.top,
                left: sparkle.left,
                fontSize: `${Math.random() * 6 + 10}px`,
                animationDelay: sparkle.delay,
                animationDuration: sparkle.duration
              }}
            >
              ♥
            </div>
          );
        }

        if (isBlossom) {
          return (
            <div
              key={sparkle.id}
              className="absolute text-[#b76e79]/30 text-xs select-none pointer-events-none animate-sparkle-float"
              style={{
                top: sparkle.top,
                left: sparkle.left,
                fontSize: `${Math.random() * 6 + 10}px`,
                animationDelay: sparkle.delay,
                animationDuration: sparkle.duration
              }}
            >
              🌸
            </div>
          );
        }

        return (
          <div
            key={sparkle.id}
            className="absolute rounded-full bg-white opacity-40 shadow-[0_0_12px_3px_rgba(255,255,255,0.9)] filter blur-[0.5px] animate-sparkle-float"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              width: sparkle.size,
              height: sparkle.size,
              animationDelay: sparkle.delay,
              animationDuration: sparkle.duration
            }}
          />
        );
      })}

      {/* Warm soft glow spheres */}
      <div className="absolute top-[-5%] left-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#f8c8dc] opacity-35 blur-[120px] pointer-events-none ambient-beating-orb" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[45vw] h-[45vw] rounded-full bg-[#e1bee7] opacity-35 blur-[120px] pointer-events-none ambient-beating-orb" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[50%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-[#fff0f3] opacity-25 blur-[130px] pointer-events-none ambient-beating-orb" style={{ animationDelay: '4s' }} />
    </div>
  );
}
