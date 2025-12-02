import React, { useState } from 'react';
import { User, Calendar, FileText, Activity, Pill, Bell, Settings, Search, X, ChevronDown } from 'lucide-react';

const InfinityHeartLogo = () => {
  return (
    <div className="relative w-16 h-10">
      <svg viewBox="0 0 100 60" className="w-full h-full">
        {/* Infinity symbol path */}
        <path
          d="M 20 30 Q 30 10, 40 30 T 60 30 Q 70 50, 80 30 Q 70 10, 60 30 T 40 30 Q 30 50, 20 30"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="3"
          strokeLinecap="round"
          className="opacity-30"
        />
        
        {/* Animated heartrate line */}
        <path
          d="M 20 30 Q 30 10, 40 30 T 60 30 Q 70 50, 80 30 Q 70 10, 60 30 T 40 30 Q 30 50, 20 30"
          fill="none"
          stroke="url(#pulseGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="200"
          strokeDashoffset="200"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="200"
            to="0"
            dur="3s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.1;0.9;1"
            dur="3s"
            repeatCount="indefinite"
          />
        </path>
        
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default InfinityHeartLogo;