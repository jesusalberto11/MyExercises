import { useEffect, useState } from 'react';
import { useExercises } from '../hooks';
import { Loader, Modal } from '../components/shared';
import { MUSCLE_GROUPS } from '../helpers';
import type { IExercise } from '../interfaces';
import './ExercisesPage.css';

interface FormData {
  name: string;
  muscle_group: string;
}

export const ExercisesPage = () => {
  const { exercises, loading, fetchExercises, createExercise, updateExercise, deleteExercise } = useExercises();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<IExercise | null>(null);
  const [filter, setFilter] = useState('');
  const [formData, setFormData] = useState<FormData>({ name: '', muscle_group: '' });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchExercises();
  }, [fetchExercises]);

  const filteredExercises = exercises.filter(
    (e) =>
      e.name.toLowerCase().includes(filter.toLowerCase()) ||
      (e.muscle_group && e.muscle_group.toLowerCase().includes(filter.toLowerCase()))
  );

  const openCreateModal = () => {
    setEditingExercise(null);
    setFormData({ name: '', muscle_group: '' });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (exercise: IExercise) => {
    setEditingExercise(exercise);
    setFormData({
      name: exercise.name,
      muscle_group: exercise.muscle_group || '',
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingExercise(null);
    setFormData({ name: '', muscle_group: '' });
    setFormError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormError('El nombre es requerido');
      return;
    }

    setSubmitting(true);
    setFormError('');

    let result;

    if (editingExercise) {
      result = await updateExercise({
        exerciseId: editingExercise.id,
        name: formData.name.trim(),
        muscle_group: formData.muscle_group || undefined,
      });
    } else {
      result = await createExercise({
        name: formData.name.trim(),
        muscle_group: formData.muscle_group || undefined,
      });
    }

    if (result.success) {
      closeModal();
    } else {
      setFormError(result.message || 'Error al guardar ejercicio');
    }

    setSubmitting(false);
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`¿Eliminar "${name}"?`)) {
      await deleteExercise(id);
    }
  };

  const groupedExercises = filteredExercises.reduce((acc, exercise) => {
    const group = exercise.muscle_group || 'Sin grupo';
    if (!acc[group]) acc[group] = [];
    acc[group].push(exercise);
    return acc;
  }, {} as Record<string, typeof exercises>);

  if (loading) {
    return (
      <div className="exercises-loading">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="exercises-page">
      <div className="exercises-header">
        <h1>Ejercicios</h1>
        <button className="btn-primary" onClick={openCreateModal}>
          + Nuevo Ejercicio
        </button>
      </div>

      <div className="exercises-filter">
        <input
          type="text"
          placeholder="Buscar ejercicio..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {Object.keys(groupedExercises).length === 0 ? (
        <div className="exercises-empty card">
          <p>No hay ejercicios registrados</p>
          <button className="btn-primary mt-2" onClick={openCreateModal}>
            Crear primer ejercicio
          </button>
        </div>
      ) : (
        <div className="exercises-groups">
          {Object.entries(groupedExercises).map(([group, items]) => (
            <div key={group} className="exercise-group card">
              <h2>{group}</h2>
              <div className="exercise-list">
                {items.map((exercise) => (
                  <div key={exercise.id} className="exercise-item">
                    <span
                      className="exercise-name"
                      onClick={() => openEditModal(exercise)}
                    >
                      {exercise.name}
                    </span>
                    <div className="exercise-actions">
                      <button
                        className="btn-edit"
                        onClick={() => openEditModal(exercise)}
                      >
                        ✎
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(exercise.id, exercise.name)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingExercise ? 'Editar Ejercicio' : 'Nuevo Ejercicio'}
      >
        <form onSubmit={handleSubmit} className="exercise-form">
          {formError && <div className="form-error">{formError}</div>}

          <div className="form-group">
            <label htmlFor="name">Nombre</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ej: Press de pecho"
            />
          </div>

          <div className="form-group">
            <label htmlFor="muscle_group">Grupo muscular</label>
            <select
              id="muscle_group"
              value={formData.muscle_group}
              onChange={(e) => setFormData({ ...formData, muscle_group: e.target.value })}
            >
              <option value="">Seleccionar...</option>
              {MUSCLE_GROUPS.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={closeModal}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? <Loader size="sm" /> : editingExercise ? 'Guardar' : 'Crear'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
