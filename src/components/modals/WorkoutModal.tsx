import { useState } from 'react';
import { Modal, Loader } from '../shared';
import { useWorkouts } from '../../hooks';
import { getToday } from '../../helpers';
import type { IExercise, ISetInput } from '../../interfaces';
import './WorkoutModal.css';

interface WorkoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  exercises: IExercise[];
}

interface SetFormData {
  tempId: number;
  exercise_id: string;
  reps: string;
  weight: string;
}

export const WorkoutModal = ({ isOpen, onClose, onSuccess, exercises }: WorkoutModalProps) => {
  const { createWorkout } = useWorkouts();
  const [date, setDate] = useState(getToday());
  const [notes, setNotes] = useState('');
  const [sets, setSets] = useState<SetFormData[]>([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  let tempIdCounter = 0;

  const addSet = () => {
    setSets([
      ...sets,
      {
        tempId: Date.now() + tempIdCounter++,
        exercise_id: exercises[0]?.id || '',
        reps: '',
        weight: '',
      },
    ]);
  };

  const updateSet = (tempId: number, field: keyof SetFormData, value: string) => {
    setSets(sets.map((s) => (s.tempId === tempId ? { ...s, [field]: value } : s)));
  };

  const removeSet = (tempId: number) => {
    setSets(sets.filter((s) => s.tempId !== tempId));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (sets.length === 0) {
      setError('Agrega al menos una serie');
      return;
    }

    const invalidSets = sets.some(
      (s) => !s.exercise_id || !s.reps || !s.weight || Number(s.reps) <= 0 || Number(s.weight) < 0
    );

    if (invalidSets) {
      setError('Completa todos los campos de las series');
      return;
    }

    setSubmitting(true);

    const setsInput: ISetInput[] = sets.map((s, index) => ({
      exercise_id: s.exercise_id,
      reps: Number(s.reps),
      weight: Number(s.weight),
      set_order: index,
    }));

    const result = await createWorkout({
      date,
      notes: notes || undefined,
      sets: setsInput,
    });

    if (result.success) {
      setSets([]);
      setNotes('');
      setDate(getToday());
      onSuccess();
    } else {
      setError(result.message || 'Error al crear entrenamiento');
    }

    setSubmitting(false);
  };

  const handleClose = () => {
    setSets([]);
    setNotes('');
    setDate(getToday());
    setError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Nuevo Entrenamiento">
      <form onSubmit={handleSubmit} className="workout-form">
        {error && <div className="form-error">{error}</div>}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Fecha</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notas (opcional)</label>
          <input
            type="text"
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej: Día de pecho"
          />
        </div>

        <div className="sets-section">
          <div className="sets-header">
            <h3>Series</h3>
            <button type="button" className="btn-secondary btn-sm" onClick={addSet}>
              + Agregar serie
            </button>
          </div>

          {sets.length === 0 ? (
            <p className="text-muted text-center">No hay series agregadas</p>
          ) : (
            <div className="sets-list">
              {sets.map((set, index) => (
                <div key={set.tempId} className="set-row">
                  <span className="set-number">{index + 1}</span>
                  <select
                    value={set.exercise_id}
                    onChange={(e) => updateSet(set.tempId, 'exercise_id', e.target.value)}
                  >
                    {exercises.map((ex) => (
                      <option key={ex.id} value={ex.id}>
                        {ex.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Reps"
                    value={set.reps}
                    onChange={(e) => updateSet(set.tempId, 'reps', e.target.value)}
                    min="1"
                  />
                  <input
                    type="number"
                    placeholder="Kg"
                    value={set.weight}
                    onChange={(e) => updateSet(set.tempId, 'weight', e.target.value)}
                    min="0"
                    step="0.5"
                  />
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeSet(set.tempId)}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={handleClose}>
            Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? <Loader size="sm" /> : 'Guardar'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
