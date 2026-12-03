'use client';

import { useState, useEffect, useRef } from 'react';
import { WorkoutPlan, WeighIn, WorkoutHistory } from '@/lib/types';
import { getWeighIns, saveWeighIn, getWorkoutHistory } from '@/lib/db';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingDown, Calendar } from 'lucide-react';

interface ProgressViewProps {
  workoutPlan: WorkoutPlan;
}

export function ProgressView({ workoutPlan }: ProgressViewProps) {
  const [weighIns, setWeighIns] = useState<WeighIn[]>([]);
  const [history, setHistory] = useState<WorkoutHistory[]>([]);
  const [newWeight, setNewWeight] = useState('');
  const [newWaist, setNewWaist] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadedToday = useRef(false);

  function localToday() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const weighInsData = await getWeighIns();
    const historyData = await getWorkoutHistory();
    setWeighIns(weighInsData);
    setHistory(historyData);
    if (!loadedToday.current) {
      const todays = weighInsData.filter(w => w.date === localToday());
      const t = todays[todays.length - 1];
      if (t) {
        setNewWeight(t.weight ? String(t.weight) : '');
        setNewWaist(t.waist !== undefined ? String(t.waist) : '');
      }
      loadedToday.current = true;
    }
  }

  // Auto-save today's weigh-in as the user types (debounced). One entry per day.
  function scheduleSave(weightStr: string, waistStr: string) {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    const weight = parseFloat(weightStr);
    if (!weightStr || isNaN(weight) || weight <= 0) {
      setSaveStatus('idle');
      return;
    }
    setSaveStatus('saving');
    saveTimer.current = setTimeout(async () => {
      const today = localToday();
      const waist = parseFloat(waistStr);
      const existing = weighIns.filter(w => w.date === today);
      const weighIn: WeighIn = {
        id: existing.length ? existing[existing.length - 1].id : `weighin-${today}`,
        date: today,
        weight,
        waist: waistStr && !isNaN(waist) ? waist : undefined,
      };
      await saveWeighIn(weighIn);
      setWeighIns(prev => [...prev.filter(w => w.id !== weighIn.id), weighIn]);
      setSaveStatus('saved');
    }, 600);
  }

  useEffect(() => () => { if (saveTimer.current) clearTimeout(saveTimer.current); }, []);

  const latestWeight = weighIns.length > 0 ? weighIns[weighIns.length - 1].weight : workoutPlan.settings.startingWeight;
  const startingWeight = workoutPlan.settings.startingWeight;
  const goalWeight = workoutPlan.settings.goalWeight;
  const weightLost = startingWeight && latestWeight ? startingWeight - latestWeight : 0;

  const weightChartData = weighIns
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(w => ({
      date: new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      weight: w.weight,
    }));

  const waistChartData = weighIns
    .filter(w => w.waist !== undefined)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(w => ({
      date: new Date(w.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      waist: w.waist,
    }));

  const weeklyWorkouts = history.reduce((acc, h) => {
    const week = getWeekNumber(new Date(h.date));
    if (!acc[week]) acc[week] = 0;
    if (h.completed) acc[week]++;
    return acc;
  }, {} as Record<string, number>);

  function getWeekNumber(date: Date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
    return `Week ${Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7)}`;
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 pb-20">
      <h2 className="text-2xl font-bold mb-6">Your Progress</h2>

      {/* Weight Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Current Weight</div>
          <div className="text-3xl font-bold">
            {latestWeight?.toFixed(1) || '—'} <span className="text-lg">{workoutPlan.settings.weightUnit}</span>
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Weight Lost</div>
          <div className="text-3xl font-bold text-green-500 flex items-center gap-2">
            <TrendingDown className="w-6 h-6" />
            {weightLost.toFixed(1)} <span className="text-lg">{workoutPlan.settings.weightUnit}</span>
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Goal Weight</div>
          <div className="text-3xl font-bold">
            {goalWeight?.toFixed(1) || '—'} <span className="text-lg">{workoutPlan.settings.weightUnit}</span>
          </div>
        </div>
      </div>

      {/* Today's Weigh-In (auto-saves) */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold">Today&apos;s Weigh-In</h3>
          <span className="text-sm text-gray-400">
            {saveStatus === 'saving' ? 'Saving…' : saveStatus === 'saved' ? 'Saved ✓' : 'Saves automatically'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Weight ({workoutPlan.settings.weightUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              value={newWeight}
              onChange={e => { setNewWeight(e.target.value); scheduleSave(e.target.value, newWaist); }}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="Weight"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Waist ({workoutPlan.settings.measurementUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              step="0.1"
              value={newWaist}
              onChange={e => { setNewWaist(e.target.value); scheduleSave(newWeight, e.target.value); }}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="Optional"
            />
          </div>
        </div>
      </div>

      {/* Weight Chart */}
      {weightChartData.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <h3 className="font-bold mb-4">Weight Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="weight" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Waist Chart */}
      {waistChartData.length > 0 && (
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          <h3 className="font-bold mb-4">Waist Measurements</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={waistChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="date" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="waist" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Workout History Calendar */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5" />
          <h3 className="font-bold">Recent Workouts</h3>
        </div>
        <div className="space-y-2">
          {history
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 10)
            .map(h => (
              <div key={h.id} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <div>
                  <div className="font-medium">{h.day}</div>
                  <div className="text-sm text-gray-400">
                    {new Date(h.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${h.completed ? 'text-green-500' : 'text-yellow-500'}`}>
                    {h.completed ? 'Complete' : 'Partial'}
                  </div>
                  <div className="text-sm text-gray-400">
                    {h.exercises.filter(ex => ex.sets.every(s => s.completed)).length}/{h.exercises.length} exercises
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-900/50 border border-blue-700 rounded-lg p-4">
        <h3 className="font-bold mb-2">Fat Loss Tips</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Maintain a calorie deficit (500 cal/day = 1 lb/week)</li>
          <li>• Eat 0.7-1g protein per lb body weight</li>
          <li>• Drink 8-10 glasses of water daily</li>
          <li>• Sleep 7-9 hours for recovery</li>
          <li>• Increase reps before adding weight</li>
          <li>• Rest 60-90s between sets (90-120s for compounds)</li>
          <li>• Keep ~2 reps in reserve</li>
          <li>• Stop if you feel sharp pain</li>
        </ul>
      </div>
    </div>
  );
}
