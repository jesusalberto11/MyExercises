import { useEffect, useState } from 'react';
import { useStats, useWorkouts, useExercises } from '../hooks';
import { Loader, Modal } from '../components/shared';
import { WorkoutModal } from '../components/modals/WorkoutModal';
import { formatDateDisplay } from '../helpers';
import './HomePage.css';

export const HomePage = () => {
  const { calendarData, summary, loading, fetchCalendarData, fetchSummary, refetch: refetchStats } = useStats();
  const { workouts, fetchWorkouts, refetch: refetchWorkouts } = useWorkouts();
  const { exercises, fetchExercises } = useExercises();
  const [isWorkoutModalOpen, setIsWorkoutModalOpen] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null);

  useEffect(() => {
    fetchCalendarData();
    fetchSummary('week');
    fetchWorkouts();
    fetchExercises();
  }, [fetchCalendarData, fetchSummary, fetchWorkouts, fetchExercises]);

  const getIntensityClass = (sets: number) => {
    if (sets === 0) return '';
    if (sets <= 5) return 'intensity-1';
    if (sets <= 10) return 'intensity-2';
    if (sets <= 15) return 'intensity-3';
    return 'intensity-4';
  };

  const generateCalendarGrid = () => {
    const today = new Date();
    const startOfYear = new Date(today.getFullYear(), 0, 1);
    const days: { date: string; sets: number }[] = [];

    const calendarMap = new Map(
      calendarData.map((d) => [d.date, d.total_sets])
    );

    for (let d = new Date(startOfYear); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        sets: calendarMap.get(dateStr) || 0,
      });
    }

    return days;
  };

  const handleWorkoutCreated = () => {
    setIsWorkoutModalOpen(false);
    refetchWorkouts();
    refetchStats();
  };

  if (loading) {
    return (
      <div className="home-loading">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Dashboard</h1>
        <button className="btn-primary" onClick={() => setIsWorkoutModalOpen(true)}>
          + Nuevo Entrenamiento
        </button>
      </div>

      {summary && (
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-value">{summary.workout_count}</span>
            <span className="stat-label">Entrenamientos</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{summary.total_sets}</span>
            <span className="stat-label">Series totales</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{summary.total_volume.toLocaleString()}</span>
            <span className="stat-label">Volumen (kg)</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{summary.unique_exercises}</span>
            <span className="stat-label">Ejercicios únicos</span>
          </div>
        </div>
      )}

      <div className="calendar-section card">
        <h2>Actividad del año</h2>
        <div className="calendar-grid">
          {generateCalendarGrid().map((day) => (
            <div
              key={day.date}
              className={`calendar-day ${getIntensityClass(day.sets)}`}
              title={`${day.date}: ${day.sets} series`}
            />
          ))}
        </div>
        <div className="calendar-legend">
          <span>Menos</span>
          <div className="legend-item" />
          <div className="legend-item intensity-1" />
          <div className="legend-item intensity-2" />
          <div className="legend-item intensity-3" />
          <div className="legend-item intensity-4" />
          <span>Más</span>
        </div>
      </div>

      <div className="recent-workouts card">
        <h2>Entrenamientos recientes</h2>
        {workouts.length === 0 ? (
          <p className="text-muted">No hay entrenamientos registrados</p>
        ) : (
          <div className="workouts-list">
            {workouts.slice(0, 5).map((workout) => (
              <div
                key={workout.id}
                className="workout-item"
                onClick={() => setSelectedWorkout(workout.id)}
              >
                <div className="workout-info">
                  <span className="workout-date">{formatDateDisplay(workout.date)}</span>
                  <span className="workout-sets">{workout.sets.length} series</span>
                </div>
                {workout.notes && (
                  <p className="workout-notes">{workout.notes}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <WorkoutModal
        isOpen={isWorkoutModalOpen}
        onClose={() => setIsWorkoutModalOpen(false)}
        onSuccess={handleWorkoutCreated}
        exercises={exercises}
      />

      {selectedWorkout && (
        <Modal
          isOpen={!!selectedWorkout}
          onClose={() => setSelectedWorkout(null)}
          title="Detalle del entrenamiento"
        >
          {(() => {
            const workout = workouts.find((w) => w.id === selectedWorkout);
            if (!workout) return null;

            const groupedSets = workout.sets.reduce((acc, set) => {
              const name = set.exercise.name;
              if (!acc[name]) acc[name] = [];
              acc[name].push(set);
              return acc;
            }, {} as Record<string, typeof workout.sets>);

            return (
              <div className="workout-detail">
                <p className="workout-detail-date">{formatDateDisplay(workout.date)}</p>
                {workout.notes && <p className="workout-detail-notes">{workout.notes}</p>}
                <div className="workout-detail-exercises">
                  {Object.entries(groupedSets).map(([name, sets]) => (
                    <div key={name} className="exercise-group">
                      <h4>{name}</h4>
                      <div className="sets-list">
                        {sets.map((set, idx) => (
                          <span key={set.id} className="set-badge">
                            {idx + 1}: {set.reps}x{set.weight}kg
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </Modal>
      )}
    </div>
  );
};
