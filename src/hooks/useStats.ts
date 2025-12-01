import { useState, useCallback, useRef } from 'react';
import { statsService } from '../models/workouts/workoutService';
import { getStartOfYear, getEndOfYear } from '../helpers';
import type { ICalendarData, ISummary } from '../interfaces';

export const useStats = () => {
  const [calendarData, setCalendarData] = useState<ICalendarData[]>([]);
  const [summary, setSummary] = useState<ISummary | null>(null);
  const [loading, setLoading] = useState(false);
  const calendarFetchedRef = useRef(false);
  const summaryFetchedRef = useRef(false);

  const fetchCalendarData = useCallback(async (force = false) => {
    if (calendarFetchedRef.current && !force) return;
    calendarFetchedRef.current = true;

    setLoading(true);
    const response = await statsService.calendar(getStartOfYear(), getEndOfYear());
    if (response.success) {
      setCalendarData(response.data);
    }
    setLoading(false);
  }, []);

  const fetchSummary = useCallback(async (period: 'week' | 'month' | 'year' = 'week', force = false) => {
    if (summaryFetchedRef.current && !force) return;
    summaryFetchedRef.current = true;

    const response = await statsService.summary(period);
    if (response.success) {
      setSummary(response.data);
    }
  }, []);

  const refetch = () => {
    fetchCalendarData(true);
    fetchSummary('week', true);
  };

  return {
    calendarData,
    summary,
    loading,
    fetchCalendarData,
    fetchSummary,
    refetch,
  };
};
