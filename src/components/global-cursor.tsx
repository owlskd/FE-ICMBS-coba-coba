'use client';

import { useEffect, useState, useRef } from 'react';

export function GlobalCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHoveringTitle, setIsHoveringTitle] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  // Use refs for animation loop to avoid dependency closures
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    let requestRef: number;
    
    const updateCursor = () => {
      // Smooth interpolation algorithm (LERP)
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.18;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.18;
      
      setPosition({
        x: currentPos.current.x,
        y: currentPos.current.y
      });
      requestRef = requestAnimationFrame(updateCursor);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // First move instantly sets it to prevent flying in from corner on reload
      if (currentPos.current.x === -100) {
        currentPos.current.x = e.clientX;
        currentPos.current.y = e.clientY;
      }
      
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      if (target.closest('.spotlight-title')) {
        setIsHoveringTitle(true);
      } else {
        setIsHoveringTitle(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    }

    const handleMouseEnter = () => {
      setIsVisible(true);
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseEnter);
    
    requestRef = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseEnter);
      cancelAnimationFrame(requestRef);
    };
  }, [isVisible]);

  const cursorOpacity = (!isVisible || isHoveringTitle) ? 0 : 1;

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: '10px',
        height: '10px',
        backgroundColor: 'var(--accent-dark, #213a78)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99999,
        transform: `translate(calc(${position.x}px - 50%), calc(${position.y}px - 50%))`,
        opacity: cursorOpacity,
        // Remove width/height transition because it's unnecessary config for LERP, but keep opacity fast
        transition: 'opacity 150ms ease',
        willChange: 'transform',
      }}
      aria-hidden="true"
    />
  );
}
