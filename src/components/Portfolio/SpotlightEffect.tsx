"use client";

import { useEffect, useMemo, useRef, useState } from 'react';

export const SpotlightEffect = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isVisible, setIsVisible] = useState(false);
  const isTouchDevice = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const disabled = isTouchDevice || prefersReducedMotion;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Throttle mouse move using rAF
  const frame = useRef<number | null>(null);
  useEffect(() => {
    if (disabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (frame.current !== null) return;
      frame.current = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        setMousePosition({ x, y });
        setIsVisible(true);
        frame.current = null;
      });
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [disabled]);

  // Generate particle positions only on client after mount to avoid SSR/client mismatch
  const particles = useMemo(() => {
    if (!mounted || disabled) return [] as Array<{ left: string; delay: string; duration: string }>;
    return Array.from({ length: 16 }).map(() => ({
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${12 + Math.random() * 6}s`,
    }));
  }, [mounted, disabled]);

  return (
    <>
      {/* Main spotlight effect */}
      {mounted && !disabled && (
        <div 
          className="spotlight"
          style={{
            '--x': `${mousePosition.x}%`,
            '--y': `${mousePosition.y}%`,
            opacity: isVisible ? 1 : 0
          } as React.CSSProperties}
        />
      )}
      
      {/* Floating particles - reduce on mobile/reduced motion */}
      {mounted && (
        <div className="particles">
          {particles.map((p, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>
      )}
      
      {/* Grid overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 5px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </>
  );
};