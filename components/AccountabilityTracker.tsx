'use client';

import { useState, useEffect } from 'react';
import { collection, doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import styles from './AccountabilityTracker.module.css';
import ProgressRing from './ProgressRing';
import StatsGrid from './StatsGrid';
import Calendar from './Calendar';
import DayModal from './DayModal';

export interface AccountabilityData {
  [dateKey: string]: string;
}

export default function AccountabilityTracker() {
  const [accountabilityData, setAccountabilityData] = useState<AccountabilityData>({});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentYear] = useState(new Date().getFullYear());
  const [loading, setLoading] = useState(true);
  const { user, signOut } = useAuth();

  const userId = user?.uid || 'demo-user';

  // Load data from Firestore on mount
  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        const docRef = doc(db, 'accountability', userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setAccountabilityData(docSnap.data() as AccountabilityData);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [userId, user]);

  // Save data to Firestore whenever it changes
  useEffect(() => {
    if (loading) return; // Don't save during initial load

    const saveData = async () => {
      try {
        const docRef = doc(db, 'accountability', userId);
        await setDoc(docRef, accountabilityData);
      } catch (error) {
        console.error('Error saving data:', error);
      }
    };

    saveData();
  }, [accountabilityData, userId, loading]);

  const handleDayClick = (dateKey: string) => {
    setSelectedDate(dateKey);
    setIsModalOpen(true);
  };

  const handleSaveDay = (note: string) => {
    if (selectedDate && note.trim()) {
      setAccountabilityData(prev => ({
        ...prev,
        [selectedDate]: note
      }));
      setIsModalOpen(false);
      setSelectedDate(null);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedDate(null);
  };

  // Calculate stats
  const today = new Date();
  const startOfYear = new Date(currentYear, 0, 1);
  const endOfYear = new Date(currentYear, 11, 31);
  const totalDays = Math.ceil((endOfYear.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const daysPassed = Math.ceil((today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const daysRemaining = totalDays - daysPassed;
  const percentageRemaining = Math.round((daysRemaining / totalDays) * 100);

  const completedDays = Object.keys(accountabilityData).length;
  const completionRate = daysPassed > 0 ? Math.round((completedDays / daysPassed) * 100) : 0;

  // Calculate streak
  let streak = 0;
  let checkDate = new Date(today);

  while (true) {
    const dateKey = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;

    if (accountabilityData[dateKey]) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }

    if (checkDate < startOfYear) break;
  }

  if (loading) {
    return (
      <div className={styles.container}>
        <div style={{textAlign: 'center', padding: '4rem', color: '#8b8d98'}}>
          Loading your accountability data...
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Accountability</h1>
          <div className={styles.subtitle}>Track Every Single Day</div>
        </div>
        <button onClick={handleSignOut} className={styles.signOutButton}>
          Sign Out
        </button>
      </header>

      <div className={styles.progressSection}>
        <ProgressRing percentage={percentageRemaining} />
        <StatsGrid
          completedDays={completedDays}
          streak={streak}
          completionRate={completionRate}
        />
      </div>

      <Calendar
        currentYear={currentYear}
        accountabilityData={accountabilityData}
        onDayClick={handleDayClick}
      />

      <DayModal
        isOpen={isModalOpen}
        selectedDate={selectedDate}
        accountabilityData={accountabilityData}
        onSave={handleSaveDay}
        onClose={handleCloseModal}
      />
    </div>
  );
}
