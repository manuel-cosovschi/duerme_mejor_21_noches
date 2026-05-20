import { useState, useCallback, useMemo } from 'react';

const KEYS = {
  completedNights: 'dmn_completed_nights',
  trackerEntries: 'dmn_tracker_entries',
  journalEntries: 'dmn_journal_entries',
  startDate: 'dmn_start_date',
};

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable
  }
}

export function useProgress() {
  const [completedNights, setCompletedNights] = useState(() => {
    const arr = loadFromStorage(KEYS.completedNights, []);
    return new Set(arr);
  });

  const [trackerEntries, setTrackerEntries] = useState(() =>
    loadFromStorage(KEYS.trackerEntries, [])
  );

  const [journalEntries, setJournalEntries] = useState(() =>
    loadFromStorage(KEYS.journalEntries, [])
  );

  const [startDate] = useState(() => {
    const existing = localStorage.getItem(KEYS.startDate);
    if (existing) return existing;
    const now = new Date().toISOString();
    localStorage.setItem(KEYS.startDate, now);
    return now;
  });

  const completeNight = useCallback((nightId) => {
    setCompletedNights((prev) => {
      const next = new Set(prev);
      next.add(nightId);
      saveToStorage(KEYS.completedNights, Array.from(next));
      return next;
    });
  }, []);

  const uncompleteNight = useCallback((nightId) => {
    setCompletedNights((prev) => {
      const next = new Set(prev);
      next.delete(nightId);
      saveToStorage(KEYS.completedNights, Array.from(next));
      return next;
    });
  }, []);

  const saveTrackerEntry = useCallback((entry) => {
    setTrackerEntries((prev) => {
      const today = new Date().toDateString();
      const filtered = prev.filter((e) => new Date(e.date).toDateString() !== today);
      const next = [{ ...entry, date: new Date().toISOString(), id: Date.now() }, ...filtered];
      saveToStorage(KEYS.trackerEntries, next);
      return next;
    });
  }, []);

  const saveJournalEntry = useCallback((entry) => {
    setJournalEntries((prev) => {
      const next = [{ ...entry, date: new Date().toISOString(), id: Date.now() }, ...prev];
      saveToStorage(KEYS.journalEntries, next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
    setCompletedNights(new Set());
    setTrackerEntries([]);
    setJournalEntries([]);
  }, []);

  const streak = useMemo(() => {
    if (trackerEntries.length === 0) return 0;
    const sorted = [...trackerEntries].sort((a, b) => new Date(b.date) - new Date(a.date));
    let count = 0;
    let current = new Date();
    current.setHours(0, 0, 0, 0);

    for (const entry of sorted) {
      const d = new Date(entry.date);
      d.setHours(0, 0, 0, 0);
      const diff = Math.round((current - d) / (1000 * 60 * 60 * 24));
      if (diff === 0 || diff === 1) {
        count++;
        current = d;
      } else {
        break;
      }
    }
    return count;
  }, [trackerEntries]);

  const avgSleepQuality = useMemo(() => {
    if (trackerEntries.length === 0) return 0;
    const sum = trackerEntries.reduce((acc, e) => acc + (e.sleepQuality || 0), 0);
    return Math.round((sum / trackerEntries.length) * 10) / 10;
  }, [trackerEntries]);

  const avgEnergy = useMemo(() => {
    if (trackerEntries.length === 0) return 0;
    const sum = trackerEntries.reduce((acc, e) => acc + (e.morningEnergy || 0), 0);
    return Math.round((sum / trackerEntries.length) * 10) / 10;
  }, [trackerEntries]);

  const completedCount = completedNights.size;

  const isNightCompleted = useCallback(
    (nightId) => completedNights.has(nightId),
    [completedNights]
  );

  const isNightAvailable = useCallback(
    (nightNumber) => {
      if (nightNumber === 1) return true;
      return completedNights.has(nightNumber - 1);
    },
    [completedNights]
  );

  const progressPercent = Math.round((completedCount / 21) * 100);

  const todayEntry = useMemo(() => {
    const today = new Date().toDateString();
    return trackerEntries.find((e) => new Date(e.date).toDateString() === today) || null;
  }, [trackerEntries]);

  return {
    completedNights,
    trackerEntries,
    journalEntries,
    startDate,
    streak,
    avgSleepQuality,
    avgEnergy,
    completedCount,
    progressPercent,
    todayEntry,
    completeNight,
    uncompleteNight,
    saveTrackerEntry,
    saveJournalEntry,
    resetProgress,
    isNightCompleted,
    isNightAvailable,
  };
}
