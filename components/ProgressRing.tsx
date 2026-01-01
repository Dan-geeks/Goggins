'use client';

import { useEffect, useRef } from 'react';
import styles from './AccountabilityTracker.module.css';

interface ProgressRingProps {
  percentage: number;
}

export default function ProgressRing({ percentage }: ProgressRingProps) {
  const progressRef = useRef<SVGCircleElement>(null);
  const radius = 120;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (progressRef.current) {
      const offset = circumference * (1 - (percentage / 100));
      progressRef.current.style.strokeDashoffset = offset.toString();
    }
  }, [percentage, circumference]);

  return (
    <div className={styles.progressRing}>
      <svg width="280" height="280">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#ff6b35', stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: '#f7931e', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#ffd23f', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <circle className={styles.ringBackground} cx="140" cy="140" r={radius}></circle>
        <circle
          ref={progressRef}
          className={styles.ringProgress}
          cx="140"
          cy="140"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
        ></circle>
      </svg>
      <div className={styles.progressText}>
        <div className={styles.percentage}>{percentage}%</div>
        <div className={styles.percentageLabel}>Year Remaining</div>
      </div>
    </div>
  );
}
