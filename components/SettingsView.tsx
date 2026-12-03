'use client';

import { useState } from 'react';
import { WorkoutPlan } from '@/lib/types';
import { exportData, importData, clearAllData } from '@/lib/db';
import { Download, Upload, Trash2, Info } from 'lucide-react';

interface SettingsViewProps {
  workoutPlan: WorkoutPlan;
  onUpdate: (plan: WorkoutPlan) => void;
}

export function SettingsView({ workoutPlan, onUpdate }: SettingsViewProps) {
  const [importing, setImporting] = useState(false);
  const [importingAppleHealth, setImportingAppleHealth] = useState(false);

  const handleExport = async () => {
    try {
      const data = await exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gym-tracker-backup-${new Date().toLocaleDateString('en-CA')}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      alert('Export failed: ' + error);
    }
  };

  const handleImport = async (file: File) => {
    try {
      setImporting(true);
      const text = await file.text();
      const data = JSON.parse(text);
      await importData(data);
      
      if (data.workoutPlan) {
        onUpdate(data.workoutPlan);
      }
      
      alert('Data imported successfully! Reloading page...');
      window.location.reload();
    } catch (error) {
      alert('Import failed: ' + error);
    } finally {
      setImporting(false);
    }
  };

  const handleAppleHealthImport = async (file: File) => {
    try {
      setImportingAppleHealth(true);
      const text = await file.text();
      const data = JSON.parse(text);
      
      if (!data.schema || data.schema.name !== 'gym-tracker-seed') {
        throw new Error('Invalid Apple Health tracker-seed.json format');
      }

      const { saveWorkoutHistory, saveWeighIn } = await import('@/lib/db');
      
      let importedCount = 0;
      
      // Import weigh-ins
      if (data.weigh_ins && Array.isArray(data.weigh_ins)) {
        for (const w of data.weigh_ins) {
          const weighIn = {
            id: `weighin-${w.date}`,
            date: w.date,
            weight: w.lb,
            notes: `Apple Health - ${w.source}`,
          };
          await saveWeighIn(weighIn);
          importedCount++;
        }
      }

      // Import waist logs
      if (data.waist_logs && Array.isArray(data.waist_logs)) {
        for (const w of data.waist_logs) {
          const weighIn = {
            id: `waist-${w.date}`,
            date: w.date,
            waist: w.inches,
            weight: 0, // Required field, will be updated later
            notes: `Apple Health - ${w.source}`,
          };
          await saveWeighIn(weighIn);
          importedCount++;
        }
      }

      // Import workout history
      if (data.workout_history && Array.isArray(data.workout_history)) {
        for (const workout of data.workout_history) {
          const minutes = Math.round(workout.minutes);
          const kcalNote = workout.kcal ? ` - ${Math.round(workout.kcal)} kcal` : '';
          
          let photoUrl = '/images/walking.jpg';
          if (workout.type.toLowerCase().includes('cycl')) photoUrl = '/images/bike.jpg';
          else if (workout.type.toLowerCase().includes('core')) photoUrl = '/images/plank.jpg';
          else if (workout.type.toLowerCase().includes('yoga')) photoUrl = '/images/stretching.jpg';
          else if (workout.type.toLowerCase().includes('stair')) photoUrl = '/images/step-up.jpg';
          
          const history = {
            id: `apple-health-${workout.date}-${Date.now()}-${Math.random()}`,
            date: workout.date,
            day: new Date(workout.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' }),
            completed: true,
            exercises: [{
              id: `${workout.type.toLowerCase()}-${workout.date}`,
              name: workout.type,
              sets: [{ targetReps: `${minutes} min`, completed: true }],
              photoUrl,
              notes: `${workout.source}${kcalNote}`,
            }],
            notes: `Apple Health: ${workout.type} ${minutes} min`,
          };
          
          await saveWorkoutHistory(history);
          importedCount++;
        }
      }

      alert(`Apple Health data imported successfully!\n\n${importedCount} entries added:\n- ${data.weigh_ins?.length || 0} weigh-ins\n- ${data.waist_logs?.length || 0} waist measurements\n- ${data.workout_history?.length || 0} workouts\n\nReloading page...`);
      window.location.reload();
    } catch (error) {
      alert('Apple Health import failed: ' + error);
    } finally {
      setImportingAppleHealth(false);
    }
  };

  const handleClearData = async () => {
    if (confirm('Are you sure you want to clear ALL data? This cannot be undone! Export a backup first.')) {
      if (confirm('Really delete everything? This is your last chance to cancel.')) {
        await clearAllData();
        alert('All data cleared. Reloading page...');
        window.location.reload();
      }
    }
  };

  const updateSettings = (field: keyof typeof workoutPlan.settings, value: any) => {
    onUpdate({
      ...workoutPlan,
      settings: {
        ...workoutPlan.settings,
        [field]: value,
      },
    });
  };

  return (
    <div className="container mx-auto max-w-2xl p-4 pb-20">
      <h2 className="text-2xl font-bold mb-6">Settings</h2>

      {/* Personal Goals */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="font-bold mb-4">Personal Goals</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Height
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={workoutPlan.settings.heightFeet ?? ''}
                onChange={e => updateSettings('heightFeet', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-24 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                placeholder="Feet"
              />
              <span className="self-center text-gray-400">ft</span>
              <input
                type="number"
                value={workoutPlan.settings.heightInches ?? ''}
                onChange={e => updateSettings('heightInches', e.target.value ? parseInt(e.target.value) : undefined)}
                className="w-24 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
                placeholder="Inches"
              />
              <span className="self-center text-gray-400">in</span>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Starting Weight ({workoutPlan.settings.weightUnit})
            </label>
            <input
              type="number"
              step="0.1"
              value={workoutPlan.settings.startingWeight ?? ''}
              onChange={e => updateSettings('startingWeight', e.target.value ? parseFloat(e.target.value) : undefined)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="Enter starting weight"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Goal Weight ({workoutPlan.settings.weightUnit})
            </label>
            <input
              type="number"
              step="0.1"
              value={workoutPlan.settings.goalWeight ?? ''}
              onChange={e => updateSettings('goalWeight', e.target.value ? parseFloat(e.target.value) : undefined)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="Enter goal weight"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Daily Step Goal
            </label>
            <input
              type="number"
              value={workoutPlan.settings.dailyStepGoal ?? ''}
              onChange={e => updateSettings('dailyStepGoal', e.target.value ? parseInt(e.target.value) : undefined)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="e.g. 10000"
            />
          </div>
        </div>
      </div>

      {/* Units */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="font-bold mb-4">Units</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Weight Unit</label>
            <select
              value={workoutPlan.settings.weightUnit}
              onChange={e => updateSettings('weightUnit', e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
            >
              <option value="lbs">Pounds (lbs)</option>
              <option value="kg">Kilograms (kg)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Measurement Unit</label>
            <select
              value={workoutPlan.settings.measurementUnit}
              onChange={e => updateSettings('measurementUnit', e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
            >
              <option value="in">Inches (in)</option>
              <option value="cm">Centimeters (cm)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Progression Preference */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="font-bold mb-4">Progression Preference</h3>
        <select
          value={workoutPlan.settings.progressionPreference}
          onChange={e => updateSettings('progressionPreference', e.target.value)}
          className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
        >
          <option value="reps-first">Increase Reps First (Recommended)</option>
          <option value="weight-first">Increase Weight First</option>
        </select>
        <p className="text-sm text-gray-400 mt-2">
          {workoutPlan.settings.progressionPreference === 'reps-first'
            ? 'When you hit the top of your rep range on all sets, add 2.5-5 lbs.'
            : 'Increase weight when form is solid, even if reps are at the low end.'}
        </p>
      </div>

      {/* Injuries/Avoid */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="font-bold mb-4">Injuries or Exercises to Avoid</h3>
        <textarea
          value={workoutPlan.settings.injuriesOrAvoid ?? ''}
          onChange={e => updateSettings('injuriesOrAvoid', e.target.value)}
          className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
          placeholder="List any injuries, pain, or exercises you should avoid"
          rows={3}
        />
      </div>

      {/* Backup & Restore */}
      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <h3 className="font-bold mb-4">Backup & Restore</h3>
        <div className="space-y-3">
          <button
            onClick={handleExport}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            <span>Export Data (JSON)</span>
          </button>
          <label className="block">
            <div className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-5 h-5" />
              <span>{importing ? 'Importing...' : 'Import Data (JSON)'}</span>
            </div>
            <input
              type="file"
              accept=".json"
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) handleImport(file);
              }}
              className="hidden"
              disabled={importing}
            />
          </label>
          <label className="block">
            <div className="w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-5 h-5" />
              <span>{importingAppleHealth ? 'Importing...' : 'Import Apple Health (tracker-seed.json)'}</span>
            </div>
            <input
              type="file"
              accept=".json"
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) handleAppleHealthImport(file);
              }}
              className="hidden"
              disabled={importingAppleHealth}
            />
          </label>
          <div className="flex items-start gap-2 p-3 bg-blue-900/30 border border-blue-700 rounded-lg">
            <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-300">
              Export your data regularly to backup your workout history, weigh-ins, and customizations. 
              Import will restore from a backup file. Use "Import Apple Health" for tracker-seed.json files 
              exported from Apple Health.
            </p>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-900/20 border border-red-700 rounded-lg p-4">
        <h3 className="font-bold text-red-400 mb-4">Danger Zone</h3>
        <button
          onClick={handleClearData}
          className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <Trash2 className="w-5 h-5" />
          <span>Clear All Data</span>
        </button>
        <p className="text-sm text-gray-400 mt-2">
          This will permanently delete all your workout history, weigh-ins, and customizations. 
          Export a backup first!
        </p>
      </div>

      {/* Gym Rules Reference */}
      <div className="bg-gray-800 rounded-lg p-4 mt-6">
        <h3 className="font-bold mb-4">Gym Session Rules</h3>
        <ul className="text-sm text-gray-300 space-y-1">
          <li>• Rest 60-90s between sets (90-120s for big compound lifts)</li>
          <li>• Controlled tempo: 2s down, 1s up</li>
          <li>• Start lighter, master form first</li>
          <li>• Keep ~2 reps in reserve (don't go to failure)</li>
          <li>• Increase reps before weight</li>
          <li>• Sessions: 60-75 minutes total</li>
          <li>• Stop immediately if you feel sharp pain</li>
          <li>• Don't double up missed days</li>
        </ul>
      </div>

      <div className="bg-gray-800 rounded-lg p-4 mt-4">
        <h3 className="font-bold mb-4">Daily Workout Order</h3>
        <ol className="text-sm text-gray-300 space-y-1">
          <li>1. Warm-up: 5-8 min cardio</li>
          <li>2. Weights: 30-40 min resistance training</li>
          <li>3. Cardio: 20-30 min steady state</li>
          <li>4. Cool-down: 5 min stretching</li>
        </ol>
      </div>
    </div>
  );
}
