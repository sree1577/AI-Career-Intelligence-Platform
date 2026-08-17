"use client";

import React from "react";

interface AppLogoProps {
  className?: string;
  size?: number;
}

export function AppLogo({ className = "", size = 36 }: AppLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="aiPrimaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>

        <linearGradient id="aiCyanGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>

        <linearGradient id="aiGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>

        <radialGradient id="centerStarGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>

        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer Hexagonal Shield / Neural Compass Contour */}
      <path
        d="M 50 8 L 86 28 L 86 72 L 50 92 L 14 72 L 14 28 Z"
        fill="#070d1d"
        stroke="url(#aiGlowGrad)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Background Subtle Tech Orbit Rings */}
      <circle cx="50" cy="50" r="32" stroke="rgba(99, 102, 241, 0.15)" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="22" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="1.2" />

      {/* Upward Career Trajectory Wings / Chevron Crest (Left Wing) */}
      <path
        d="M 50 20 L 26 56 L 38 56 L 50 36 L 62 56 L 74 56 Z"
        fill="url(#aiPrimaryGrad)"
        opacity="0.95"
      />

      {/* Intersecting AI Neural Spark (Cyan Dynamic Slices) */}
      <path
        d="M 50 34 L 32 68 L 44 68 L 50 56 L 56 68 L 68 68 Z"
        fill="url(#aiCyanGrad)"
        opacity="0.95"
      />

      {/* Lower Foundation Arrow Crest */}
      <path
        d="M 50 50 L 40 76 L 47 76 L 50 68 L 53 76 L 60 76 Z"
        fill="#ffffff"
        opacity="0.9"
      />

      {/* Radiant Glowing Central AI Core Star */}
      <circle cx="50" cy="48" r="8" fill="url(#centerStarGlow)" filter="url(#softGlow)" />
      
      {/* 4-Point Brilliance Core Star */}
      <path
        d="M 50 40 Q 50 48 58 48 Q 50 48 50 56 Q 50 48 42 48 Q 50 48 50 40 Z"
        fill="#ffffff"
      />

      {/* Tech Nodes (Corner Accents) */}
      <circle cx="50" cy="8" r="2.5" fill="#38bdf8" />
      <circle cx="86" cy="28" r="2.5" fill="#818cf8" />
      <circle cx="86" cy="72" r="2.5" fill="#06b6d4" />
      <circle cx="50" cy="92" r="2.5" fill="#6366f1" />
      <circle cx="14" cy="72" r="2.5" fill="#a855f7" />
      <circle cx="14" cy="28" r="2.5" fill="#38bdf8" />
    </svg>
  );
}
