import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const EnergyRibbon: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current || !svgRef.current) return;

    const pathLength = pathRef.current.getTotalLength();
    
    // Set up the dash array and offset to hide the path initially
    gsap.set(pathRef.current, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    const ctx = gsap.context(() => {
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1, // Smooth scrubbing
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-multiply opacity-20">
      <svg 
        ref={svgRef}
        className="w-full h-full"
        viewBox="0 0 1000 3000"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="ribbonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#007AFF" />
            <stop offset="33%" stopColor="#5E5CE6" />
            <stop offset="66%" stopColor="#FF2D55" />
            <stop offset="100%" stopColor="#FF9500" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          d="M 100,0 C 300,500 800,800 500,1200 C 200,1600 800,2000 500,2400 C 200,2800 800,2900 500,3000"
          stroke="url(#ribbonGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          className="drop-shadow-2xl"
        />
      </svg>
    </div>
  );
};
