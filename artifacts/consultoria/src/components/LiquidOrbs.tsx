import React, { useEffect, useRef } from 'react';

export const LiquidOrbs: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { clientX, clientY } = e;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      orbsRef.current.forEach((orb, index) => {
        if (!orb) return;
        
        const speed = (index + 1) * 0.02;
        const x = (windowWidth / 2 - clientX) * speed;
        const y = (windowHeight / 2 - clientY) * speed;
        
        orb.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div 
        ref={el => orbsRef.current[0] = el}
        className="absolute top-[10%] left-[10%] w-[400px] h-[400px] rounded-full mix-blend-multiply opacity-30 animate-[blob_10s_infinite]"
        style={{
          background: 'radial-gradient(circle at center, #007AFF 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'transform 0.5s ease-out'
        }}
      />
      <div 
        ref={el => orbsRef.current[1] = el}
        className="absolute top-[30%] right-[10%] w-[350px] h-[350px] rounded-full mix-blend-multiply opacity-20 animate-[blob_12s_infinite_2s]"
        style={{
          background: 'radial-gradient(circle at center, #5E5CE6 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'transform 0.6s ease-out'
        }}
      />
      <div 
        ref={el => orbsRef.current[2] = el}
        className="absolute bottom-[20%] left-[20%] w-[300px] h-[300px] rounded-full mix-blend-multiply opacity-25 animate-[blob_11s_infinite_4s]"
        style={{
          background: 'radial-gradient(circle at center, #FF2D55 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'transform 0.7s ease-out'
        }}
      />
      <div 
        ref={el => orbsRef.current[3] = el}
        className="absolute bottom-[10%] right-[20%] w-[450px] h-[450px] rounded-full mix-blend-multiply opacity-20 animate-[blob_14s_infinite_6s]"
        style={{
          background: 'radial-gradient(circle at center, #FF9500 0%, transparent 70%)',
          filter: 'blur(60px)',
          transition: 'transform 0.8s ease-out'
        }}
      />
    </div>
  );
};
