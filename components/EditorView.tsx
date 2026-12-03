'use client';

import { useState } from 'react';
import { WorkoutPlan, DayPlan, Exercise, ExerciseSet } from '@/lib/types';
import { defaultWorkoutPlan } from '@/lib/defaultPlan';
import { Plus, Trash2, ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react';

interface EditorViewProps {
  workoutPlan: WorkoutPlan;
  onUpdate: (plan: WorkoutPlan) => void;
}

export function EditorView({ workoutPlan, onUpdate }: EditorViewProps) {
  const [expandedDay, setExpandedDay] = useState<string | null>(null);

  const addExercise = (dayIndex: number) => {
    const newExercise: Exercise = {
      id: `ex-${Date.now()}`,
      name: 'New Exercise',
      sets: [{ targetReps: '10-12' }],
      photoUrl: '/images/placeholder.jpg',
      notes: '',
    };

    const updatedDays = [...workoutPlan.days];
    updatedDays[dayIndex].exercises.push(newExercise);
    onUpdate({ ...workoutPlan, days: updatedDays });
  };

  const removeExercise = (dayIndex: number, exerciseIndex: number) => {
    const updatedDays = [...workoutPlan.days];
    updatedDays[dayIndex].exercises.splice(exerciseIndex, 1);
    onUpdate({ ...workoutPlan, days: updatedDays });
  };

  const updateExercise = (dayIndex: number, exerciseIndex: number, field: keyof Exercise, value: any) => {
    const updatedDays = [...workoutPlan.days];
    updatedDays[dayIndex].exercises[exerciseIndex] = {
      ...updatedDays[dayIndex].exercises[exerciseIndex],
      [field]: value,
    };
    onUpdate({ ...workoutPlan, days: updatedDays });
  };

  const addSet = (dayIndex: number, exerciseIndex: number) => {
    const updatedDays = [...workoutPlan.days];
    const exercise = updatedDays[dayIndex].exercises[exerciseIndex];
    exercise.sets.push({ targetReps: '10-12' });
    onUpdate({ ...workoutPlan, days: updatedDays });
  };

  const removeSet = (dayIndex: number, exerciseIndex: number, setIndex: number) => {
    const updatedDays = [...workoutPlan.days];
    updatedDays[dayIndex].exercises[exerciseIndex].sets.splice(setIndex, 1);
    onUpdate({ ...workoutPlan, days: updatedDays });
  };

  const updateSet = (dayIndex: number, exerciseIndex: number, setIndex: number, field: keyof ExerciseSet, value: any) => {
    const updatedDays = [...workoutPlan.days];
    const set = updatedDays[dayIndex].exercises[exerciseIndex].sets[setIndex];
    updatedDays[dayIndex].exercises[exerciseIndex].sets[setIndex] = {
      ...set,
      [field]: value,
    };
    onUpdate({ ...workoutPlan, days: updatedDays });
  };

  const handlePhotoUpload = (dayIndex: number, exerciseIndex: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      updateExercise(dayIndex, exerciseIndex, 'photoUrl', dataUrl);
      localStorage.setItem(`exercise-photo-${workoutPlan.days[dayIndex].exercises[exerciseIndex].id}`, dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const restoreDefaults = () => {
    if (confirm('Are you sure you want to restore the default workout plan? This will overwrite all your customizations.')) {
      onUpdate(defaultWorkoutPlan);
    }
  };

  return (
    <div className="container mx-auto max-w-4xl p-4 pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Edit Workout Plan</h2>
        <button
          onClick={restoreDefaults}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm"
        >
          Restore Defaults
        </button>
      </div>

      <div className="space-y-4">
        {workoutPlan.days.map((day, dayIndex) => (
          <div key={day.day} className="bg-gray-800 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
              className="w-full p-4 flex items-center justify-between hover:bg-gray-750"
            >
              <div className="flex items-center gap-3">
                <span className="font-bold text-lg">{day.day}</span>
                <span className="text-sm text-gray-400">
                  {day.exercises.length} exercises
                </span>
              </div>
              {expandedDay === day.day ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>

            {expandedDay === day.day && (
              <div className="p-4 border-t border-gray-700 space-y-4">
                {day.exercises.map((exercise, exerciseIndex) => (
                  <div key={exercise.id} className="bg-gray-900 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1 space-y-2">
                        <input
                          type="text"
                          value={exercise.name}
                          onChange={e => updateExercise(dayIndex, exerciseIndex, 'name', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white font-bold"
                          placeholder="Exercise name"
                        />
                        <textarea
                          value={exercise.notes || ''}
                          onChange={e => updateExercise(dayIndex, exerciseIndex, 'notes', e.target.value)}
                          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm"
                          placeholder="Form cues or notes"
                          rows={2}
                        />
                      </div>
                      <button
                        onClick={() => removeExercise(dayIndex, exerciseIndex)}
                        className="ml-2 p-2 text-red-500 hover:bg-red-900/20 rounded"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Photo Upload */}
                    <div className="mb-3">
                      <label className="flex items-center gap-2 cursor-pointer bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg border border-gray-700">
                        <ImageIcon className="w-4 h-4" />
                        <span className="text-sm">Change Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => {
                            const file = e.target.files?.[0];
                            if (file) handlePhotoUpload(dayIndex, exerciseIndex, file);
                          }}
                          className="hidden"
                        />
                      </label>
                      {exercise.photoUrl && (
                        <div className="mt-2 text-xs text-gray-400 truncate">
                          {exercise.photoUrl.substring(0, 50)}...
                        </div>
                      )}
                    </div>

                    {/* Sets */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Sets</span>
                        <button
                          onClick={() => addSet(dayIndex, exerciseIndex)}
                          className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded"
                        >
                          Add Set
                        </button>
                      </div>
                      {exercise.sets.map((set, setIndex) => (
                        <div key={setIndex} className="flex items-center gap-2">
                          <span className="text-sm w-12">#{setIndex + 1}</span>
                          <input
                            type="text"
                            value={set.targetReps}
                            onChange={e => updateSet(dayIndex, exerciseIndex, setIndex, 'targetReps', e.target.value)}
                            className="flex-1 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm"
                            placeholder="e.g. 10-12"
                          />
                          <input
                            type="number"
                            value={set.targetWeight ?? ''}
                            onChange={e => updateSet(dayIndex, exerciseIndex, setIndex, 'targetWeight', e.target.value ? parseFloat(e.target.value) : undefined)}
                            className="w-20 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm"
                            placeholder="Weight"
                            step="0.5"
                          />
                          <span className="text-xs text-gray-400 w-8">{workoutPlan.settings.weightUnit}</span>
                          {exercise.sets.length > 1 && (
                            <button
                              onClick={() => removeSet(dayIndex, exerciseIndex, setIndex)}
                              className="p-1 text-red-500 hover:bg-red-900/20 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <button
                  onClick={() => addExercise(dayIndex)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add Exercise</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
