'use client';

import React, { useRef, useState, useEffect } from 'react';

type SpotlightTitleProps = {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span';
  children: React.ReactNode;
  className?: string;
  baseColor?: string;
  spotlightTextColor?: string;
  spotlightBgColor?: string;
};

export function SpotlightTitle({ 
  as: Component = 'h2', 
  children, 
  className = '',
  baseColor = 'var(--accent-dark, #213a78)',
  spotlightTextColor = '#ffffff',
  spotlightBgColor = 'var(--accent-dark, #213a78)',
}: SpotlightTitleProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [size, setSize] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      setSize(Math.max((rect.height / 2) + 2, 30));
    };

    if (isHovered) {
      window.addEventListener('mousemove', handleMouseMove);
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setSize(Math.max((rect.height / 2) + 2, 30));
      }
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isHovered]);

  return (
    <Component
      ref={containerRef as any}
      className={`spotlight-title ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        display: 'inline-block',
        cursor: 'none',
        zIndex: isHovered ? 50 : 1,
      }}
    >
      {/* Base Text */}
      <span style={{ color: baseColor }}>
        {children}
      </span>

      {/* Overlay Text inside spotlight mask */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-60px',
          left: '-60px',
          right: '-60px',
          bottom: '-60px',
          padding: '60px',
          boxSizing: 'border-box',
          color: spotlightTextColor,
          backgroundColor: spotlightBgColor,
          textShadow: 'none', // Prevent base shadows from looking messy inside the spotlight
          pointerEvents: 'none',
          opacity: isHovered ? 1 : 0,
          clipPath: `circle(${isHovered ? size : 0}px at ${position.x + 60}px ${position.y + 60}px)`,
          transition: 'opacity 0.2s ease, clip-path 0.1s ease-out',
          zIndex: 2,
        }}
      >
        {children}
      </span>
    </Component>
  );
}
