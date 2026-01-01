'use client';

import styles from './AccountabilityTracker.module.css';
import { AccountabilityData } from './AccountabilityTracker';

interface CalendarProps {
  currentYear: number;
  accountabilityData: AccountabilityData;
  onDayClick: (dateKey: string) => void;
}

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getDayOfWeek(day: number, month: number, year: number): number {
  return new Date(year, month, day).getDay();
}

export default function Calendar({ currentYear, accountabilityData, onDayClick }: CalendarProps) {
  // Get today's date for comparison
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <div className={styles.calendarSection}>
      {months.map((month, monthIndex) => {
        const daysInMonth = getDaysInMonth(monthIndex, currentYear);
        const days = [];

        for (let day = 1; day <= daysInMonth; day++) {
          const dateKey = `${currentYear}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const dayOfWeek = getDayOfWeek(day, monthIndex, currentYear);
          const isCompleted = !!accountabilityData[dateKey];

          // Check if day is in the past
          const dayDate = new Date(currentYear, monthIndex, day);
          dayDate.setHours(0, 0, 0, 0);
          const isPast = dayDate < today;

          days.push(
            <div
              key={dateKey}
              className={`${styles.dayCell} ${isCompleted ? styles.completed : ''} ${isPast ? styles.past : ''}`}
              onClick={() => onDayClick(dateKey)}
            >
              <div className={styles.dayNumber}>{day}</div>
              <div className={styles.dayName}>{dayNames[dayOfWeek]}</div>
            </div>
          );
        }

        return (
          <div key={month} className={styles.monthContainer}>
            <div className={styles.monthHeader}>{month}</div>
            <div className={styles.daysGrid}>{days}</div>
          </div>
        );
      })}
    </div>
  );
}
