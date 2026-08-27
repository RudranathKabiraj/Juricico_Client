"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function GlowCard({
  children,
  className,
  as: Component = "div",
  ...props
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  [key: string]: any;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    window.requestAnimationFrame(() => {
      const currentCard = cardRef.current;
      if (!currentCard) return;
      const rect = currentCard.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      setCoords({ x, y });
    });
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative overflow-hidden border border-line bg-[#131210] transition-colors duration-500 hover:border-gold/30",
        className
      )}
      {...props}
    >
      {/* Spotlight Radial Glow Overlay */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, rgba(180, 154, 106, 0.12), transparent 80%)`,
        }}
      />
      
      {/* Card Content wrapper to make sure it renders above the glow */}
      <div className="relative z-10 h-full w-full flex flex-col">
        {children}
      </div>
    </Component>
  );
}
