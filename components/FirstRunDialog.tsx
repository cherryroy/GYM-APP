'use client';

import { useState } from 'react';
import { WorkoutPlan } from '@/lib/types';
import { X } from 'lucide-react';

interface FirstRunDialogProps {
  onClose: () => void;
  workoutPlan: WorkoutPlan;
  onUpdate: (plan: WorkoutPlan) => void;
}

export function FirstRunDialog({ onClose, workoutPlan, onUpdate }: FirstRunDialogProps) {
  const [startingWeight, setStartingWeight] = useState('');
  const [goalWeight, setGoalWeight] = useState('');

  const handleSave = () => {
    if (startingWeight || goalWeight) {
      onUpdate({
        ...workoutPlan,
        settings: {
          ...workoutPlan.settings,
          startingWeight: startingWeight ? parseFloat(startingWeight) : undefined,
          goalWeight: goalWeight ? parseFloat(goalWeight) : undefined,
        },
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Welcome to EOS Gym Tracker!</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <p className="text-gray-300 mb-6">
          This app helps you track your gym workouts and weight loss journey. 
          Let's set up your goals to get started.
        </p>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Starting Weight ({workoutPlan.settings.weightUnit}) - Optional
            </label>
            <input
              type="number"
              step="0.1"
              value={startingWeight}
              onChange={e => setStartingWeight(e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="Enter your current weight"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Goal Weight ({workoutPlan.settings.weightUnit}) - Optional
            </label>
            <input
              type="number"
              step="0.1"
              value={goalWeight}
              onChange={e => setGoalWeight(e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white"
              placeholder="Enter your target weight"
            />
          </div>
        </div>

        <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-300">
            You can customize your workout plan, add exercises, and track progress from the app. 
            All data is stored locally on your device and works offline.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium"
          >
            {startingWeight || goalWeight ? 'Save & Continue' : 'Skip for Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
