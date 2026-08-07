"use client";

import React, { useState, MouseEvent } from "react";
import Link from "next/link";

interface RippleButtonProps {
  href?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function RippleButton({ href, children, className, style }: RippleButtonProps) {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { x, y, id }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none z-0"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 20,
            height: 20,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
    </>
  );

  const mergedClassName = `relative overflow-hidden ${className || ""}`;

  if (href) {
    return (
      <Link href={href} className={mergedClassName} style={style} onClick={handleClick}>
        {content}
      </Link>
    );
  }

  return (
    <button className={mergedClassName} style={style} onClick={handleClick}>
      {content}
    </button>
  );
}
