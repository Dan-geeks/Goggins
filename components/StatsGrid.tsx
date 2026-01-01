'use client';

import styles from './AccountabilityTracker.module.css';

interface StatsGridProps {
  completedDays: number;
  streak: number;
  completionRate: number;
}

export default function StatsGrid({ completedDays, streak, completionRate }: StatsGridProps) {
  return (
    <div className={styles.statsGrid}>
      <div className={styles.statCard}>
        <div className={styles.statValue}>{completedDays}</div>
        <div className={styles.statLabel}>Days Completed</div>
      </div>
      <div className={styles.statCard}>
        <div className={styles.statValue}>{streak}</div>
        <div className={styles.statLabel}>Current Streak</div>
      </div>
      <div className={styles.statCard}>
        <div className={styles.statValue}>{completionRate}%</div>
        <div className={styles.statLabel}>Completion Rate</div>
      </div>
    </div>
  );
}
