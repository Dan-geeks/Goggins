'use client';

import { useState, useEffect } from 'react';
import styles from './AccountabilityTracker.module.css';
import { AccountabilityData } from './AccountabilityTracker';
import { getDailyPrompt, getDailyQuoteForDate } from '../gemini';

interface DayModalProps {
  isOpen: boolean;
  selectedDate: string | null;
  accountabilityData: AccountabilityData;
  onSave: (note: string) => void;
  onClose: () => void;
}

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function DayModal({
  isOpen,
  selectedDate,
  accountabilityData,
  onSave,
  onClose
}: DayModalProps) {
  const [note, setNote] = useState('');
  const [dailyPrompt, setDailyPrompt] = useState('What did you accomplish today?');
  const [dailyQuote, setDailyQuote] = useState('');
  const [loadingPrompt, setLoadingPrompt] = useState(false);

  // Check if selected date is in the past
  const isPastDay = () => {
    if (!selectedDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [year, month, day] = selectedDate.split('-').map(Number);
    const selectedDay = new Date(year, month - 1, day);
    selectedDay.setHours(0, 0, 0, 0);
    return selectedDay < today;
  };
  
  const isPast = isPastDay();

  // Load existing note when modal opens
  useEffect(() => {
    if (selectedDate && accountabilityData[selectedDate]) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setNote(accountabilityData[selectedDate]);
    } else {
      setNote('');
    }
  }, [selectedDate, accountabilityData]);

  // Load AI-generated prompt and quote when modal opens
  useEffect(() => {
    if (isOpen && selectedDate) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoadingPrompt(true);

      // Generate prompt and quote
      Promise.all([
        getDailyPrompt(selectedDate),
        getDailyQuoteForDate(selectedDate)
      ]).then(([prompt, quote]) => {
        setDailyPrompt(prompt);
        setDailyQuote(quote);
        setLoadingPrompt(false);
      }).catch(error => {
        console.error('Error loading AI content:', error);
        setDailyPrompt('What made today meaningful for you?');
        setDailyQuote('Every day tracked is a step forward.');
        setLoadingPrompt(false);
      });
    }
  }, [isOpen, selectedDate]);

  const handleSave = () => {
    // Prevent saving on past days
    if (isPast) {
      alert('You cannot edit past days!');
      return;
    }
    
    if (note.trim()) {
      onSave(note);
      setNote('');
    } else {
      alert('Please write what you did today to keep yourself accountable!');
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getFormattedDate = () => {
    if (!selectedDate) return '';
    const [year, month, day] = selectedDate.split('-').map(Number);
    return `${months[month - 1]} ${day}, ${year}`;
  };

  return (
    <div
      className={`${styles.modal} ${isOpen ? styles.active : ''}`}
      onClick={handleBackdropClick}
    >
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          {getFormattedDate()}
          {isPast && <span style={{color: '#8b8d98', fontSize: '1rem', marginLeft: '0.5rem'}}>(View Only)</span>}
        </div>

        {/* Daily Motivational Quote */}
        {dailyQuote && (
          <div className={styles.dailyQuote}>
            {loadingPrompt ? (
              <span style={{color: '#8b8d98'}}>✨ Loading inspiration...</span>
            ) : (
              <>
                <span className={styles.quoteIcon}>💡</span>
                <span className={styles.quoteText}>{dailyQuote}</span>
              </>
            )}
          </div>
        )}

        {/* Dynamic AI Prompt */}
        <textarea
          className={styles.textarea}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={loadingPrompt ? 'Loading your personalized prompt...' : dailyPrompt}
          readOnly={isPast}
          style={isPast ? {opacity: 0.6, cursor: 'not-allowed'} : {}}
        />

        <div className={styles.modalButtons}>
          {!isPast && (
            <button
              className={`${styles.button} ${styles.btnPrimary}`}
              onClick={handleSave}
              disabled={loadingPrompt}
            >
              Save & Mark Complete
            </button>
          )}
          <button
            className={`${styles.button} ${styles.btnSecondary}`}
            onClick={onClose}
          >
            {isPast ? 'Close' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
}