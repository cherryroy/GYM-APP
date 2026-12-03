'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { WorkoutPlan, WorkoutHistory, Exercise } from '@/lib/types';
import { getWorkoutHistoryByDate, getWorkoutHistory, saveWorkoutHistory } from '@/lib/db';
import { localDateStr } from '@/lib/date';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { RestTimer } from './RestTimer';

interface DayViewProps {
  workoutPlan: WorkoutPlan;
}

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function DayView({ workoutPlan }: DayViewProps) {
  const [selectedDate, setSelectedDate] = useState(() => {
    return localDateStr();
  });
  const [selectedDay, setSelectedDay] = useState(() => DAYS[new Date().getDay()]);
  const [todayHistory, setTodayHistory] = useState<WorkoutHistory | null>(null);
  const [pastHistory, setPastHistory] = useState<WorkoutHistory[]>([]);
  const [showTimer, setShowTimer] = useState(false);

  useEffect(() => {
    loadHistory();
  }, [selectedDate]);

  async function loadHistory() {
    const history = await getWorkoutHistoryByDate(selectedDate);
    setTodayHistory(history);
    const all = await getWorkoutHistory();
    setPastHistory(all.filter(h => h.date < selectedDate).sort((a, b) => (a.date < b.date ? 1 : -1)));
  }

  // Loaded lifts get a weight box even if the plan never gave them a starting weight.
  const WEIGHTED = /pushdown|curl|calf|squat|hip thrust|step-up|lunge|pallof|press|row|pulldown|pull-up|raise|deadlift|extension|pec deck|face pull|fly/i;
  const NOT_WEIGHTED = /treadmill|warm-up|cardio|walk|bike|elliptical|stretch|mobility|plank|bird dog|dead bug|crunch/i;
  function isWeighted(ex: Exercise, st: { targetWeight?: number }) {
    return st.targetWeight !== undefined || (WEIGHTED.test(ex.name) && !NOT_WEIGHTED.test(ex.name));
  }
  function isTimed(reps: string) {
    return /min|hr|\d\s*s\b|s\/side/i.test(reps || '');
  }

  // Latest weights logged for this exercise before the selected date (matched by id, then name).
  function lastWeightsFor(ex: Exercise): (number | undefined)[] | null {
    for (const h of pastHistory) {
      const prev = h.exercises.find(e => e.id === ex.id) ||
        h.exercises.find(e => e.name.trim().toLowerCase() === ex.name.trim().toLowerCase());
      if (!prev) continue;
      const weights = prev.sets.map(s => s.actualWeight ?? s.targetWeight);
      if (weights.some(w => w !== undefined && !isNaN(w as number))) return weights;
    }
    return null;
  }

  const dayPlan = workoutPlan.days.find(d => d.day === selectedDay);

  if (!dayPlan) {
    return <div className="p-4">No plan for this day</div>;
  }

  const exercises = todayHistory?.exercises || dayPlan.exercises.map(ex => {
    const last = lastWeightsFor(ex);
    if (!last) return { ...ex, sets: ex.sets.map(st => ({ ...st })) };
    const lastKnown = [...last].reverse().find(w => w !== undefined && !isNaN(w as number));
    return {
      ...ex,
      sets: ex.sets.map((st, i) => {
        const w = last[i] ?? lastKnown;
        return w !== undefined && isWeighted(ex, st) ? { ...st, targetWeight: w, actualWeight: undefined } : { ...st };
      }),
    };
  });

  async function toggleExerciseComplete(exerciseId: string) {
    const updatedExercises = exercises.map(ex => {
      if (ex.id === exerciseId) {
        const allCompleted = ex.sets.every(s => s.completed);
        return {
          ...ex,
          sets: ex.sets.map(s => ({ ...s, completed: !allCompleted })),
        };
      }
      return ex;
    });

    const history: WorkoutHistory = {
      id: `history-${selectedDate}`,
      date: selectedDate,
      day: selectedDay,
      exercises: updatedExercises,
      completed: updatedExercises.every(ex => ex.sets.every(s => s.completed)),
    };

    await saveWorkoutHistory(history);
    setTodayHistory(history);
  }

  async function toggleSetComplete(exerciseId: string, setIndex: number) {
    const updatedExercises = exercises.map(ex => {
      if (ex.id === exerciseId) {
        return {
          ...ex,
          sets: ex.sets.map((s, idx) =>
            idx === setIndex ? { ...s, completed: !s.completed } : s
          ),
        };
      }
      return ex;
    });

    const history: WorkoutHistory = {
      id: `history-${selectedDate}`,
      date: selectedDate,
      day: selectedDay,
      exercises: updatedExercises,
      completed: updatedExercises.every(ex => ex.sets.every(s => s.completed)),
    };

    await saveWorkoutHistory(history);
    setTodayHistory(history);
  }

  async function updateWeight(exerciseId: string, setIndex: number, weight: number) {
    return updateSet(exerciseId, setIndex, { actualWeight: isNaN(weight) ? undefined : weight });
  }

  async function updateReps(exerciseId: string, setIndex: number, reps: number) {
    return updateSet(exerciseId, setIndex, { actualReps: isNaN(reps) ? undefined : reps });
  }

  async function updateSet(exerciseId: string, setIndex: number, patch: Partial<Exercise['sets'][number]>) {
    const updatedExercises = exercises.map(ex => {
      if (ex.id === exerciseId) {
        return {
          ...ex,
          sets: ex.sets.map((s, idx) =>
            idx === setIndex ? { ...s, ...patch } : s
          ),
        };
      }
      return ex;
    });

    const history: WorkoutHistory = {
      id: `history-${selectedDate}`,
      date: selectedDate,
      day: selectedDay,
      exercises: updatedExercises,
      completed: updatedExercises.every(ex => ex.sets.every(s => s.completed)),
    };

    await saveWorkoutHistory(history);
    setTodayHistory(history);
  }

  const completedCount = exercises.filter(ex => ex.sets.every(s => s.completed)).length;
  const totalCount = exercises.length;

  return (
    <div className="container mx-auto max-w-2xl p-4 pb-20">
      {/* Day Selector */}
      <div className="mb-4">
        <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
          {DAYS.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                selectedDay === day
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {day.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      {/* Date Picker */}
      <div className="mb-4">
        <input
          type="date"
          value={selectedDate}
          onChange={e => setSelectedDate(e.target.value)}
          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white"
        />
      </div>

      {/* Progress Bar */}
      <div className="mb-6 bg-gray-800 rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">Progress</span>
          <span className="text-lg font-bold">{completedCount}/{totalCount}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all"
            style={{ width: `${(completedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Rest Timer Button */}
      <button
        onClick={() => setShowTimer(true)}
        className="w-full mb-4 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2"
      >
        <Clock className="w-5 h-5" />
        <span>Start Rest Timer</span>
      </button>

      {/* Exercises */}
      <div className="space-y-4">
        {exercises.map((exercise, exerciseIdx) => {
          const isExerciseComplete = exercise.sets.every(s => s.completed);
          
          return (
            <div
              key={exercise.id}
              className={`bg-gray-800 rounded-lg overflow-hidden ${
                isExerciseComplete ? 'ring-2 ring-green-500' : ''
              }`}
            >
              {/* Exercise Image */}
              <div className="relative w-full h-48 bg-gray-700">
                <Image
                  src={exercise.photoUrl?.startsWith('/') ? `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${exercise.photoUrl}` : exercise.photoUrl}
                  alt={exercise.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              {/* Exercise Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{exercise.name}</h3>
                    <p className="text-2xl text-blue-400 font-bold mt-1">
                      {exercise.sets.length} × {exercise.sets[0]?.targetReps || ''}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleExerciseComplete(exercise.id)}
                    className="ml-2"
                  >
                    {isExerciseComplete ? (
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : (
                      <Circle className="w-8 h-8 text-gray-500" />
                    )}
                  </button>
                </div>

                {exercise.notes && (
                  <p className="text-sm text-gray-400 mb-3">{exercise.notes}</p>
                )}

                {/* Sets */}
                <div className="space-y-2">
                  {exercise.sets.map((set, setIdx) => (
                    <div
                      key={setIdx}
                      className="flex items-center gap-2 bg-gray-900 rounded-lg p-3"
                    >
                      <button
                        onClick={() => toggleSetComplete(exercise.id, setIdx)}
                        className="flex-shrink-0"
                      >
                        {set.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-500" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-500" />
                        )}
                      </button>
                      <span className="text-sm font-medium w-16">Set {setIdx + 1}</span>
                      <span className="text-sm text-gray-400 flex-1">{set.targetReps}</span>
                      {!isTimed(set.targetReps) && (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            inputMode="numeric"
                            aria-label="reps"
                            value={set.actualReps ?? ''}
                            placeholder={String(parseInt(set.targetReps) || '')}
                            onChange={e => updateReps(exercise.id, setIdx, parseInt(e.target.value))}
                            className="w-14 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-sm"
                            step="1"
                          />
                          <span className="text-sm text-gray-400">reps</span>
                        </div>
                      )}
                      {isWeighted(exercise, set) && (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            inputMode="decimal"
                            aria-label="weight"
                            value={set.actualWeight ?? set.targetWeight ?? ''}
                            placeholder="0"
                            onChange={e => updateWeight(exercise.id, setIdx, parseFloat(e.target.value))}
                            className="w-20 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-sm"
                            step="0.5"
                          />
                          <span className="text-sm text-gray-400">{workoutPlan.settings.weightUnit}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Rest Timer Modal */}
      {showTimer && <RestTimer onClose={() => setShowTimer(false)} />}
    </div>
  );
}
