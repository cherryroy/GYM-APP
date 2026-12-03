'use client';

import { useState, useEffect } from 'react';
import { DayView } from '@/components/DayView';
import { ProgressView } from '@/components/ProgressView';
import { EditorView } from '@/components/EditorView';
import { SettingsView } from '@/components/SettingsView';
import { FirstRunDialog } from '@/components/FirstRunDialog';
import { getWorkoutPlan, saveWorkoutPlan, getWorkoutHistory, getWeighIns } from '@/lib/db';
import { defaultWorkoutPlan, defaultHistory, defaultWeighIns } from '@/lib/defaultPlan';
import type { WorkoutPlan } from '@/lib/types';
import { Dumbbell, TrendingUp, Edit, Settings, Menu } from 'lucide-react';

export default function Home() {
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [currentView, setCurrentView] = useState<'day' | 'progress' | 'editor' | 'settings'>('day');
  const [showFirstRun, setShowFirstRun] = useState(false);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        let plan = await getWorkoutPlan();
        
        if (!plan) {
          plan = defaultWorkoutPlan;
          await saveWorkoutPlan(plan);
          
          const history = await getWorkoutHistory();
          if (history.length === 0) {
            const { saveWorkoutHistory, saveWeighIn } = await import('@/lib/db');
            for (const h of defaultHistory) {
              await saveWorkoutHistory(h);
            }
            for (const w of defaultWeighIns) {
              await saveWeighIn(w);
            }
          }

          const hasSeenFirstRun = localStorage.getItem('hasSeenFirstRun');
          if (!hasSeenFirstRun) {
            setShowFirstRun(true);
          }
        }
        
        setWorkoutPlan(plan);
      } catch (error) {
        console.error('Failed to load data:', error);
        setWorkoutPlan(defaultWorkoutPlan);
      } finally {
        setLoading(false);
      }
    }
    
    loadData();
  }, []);

  const handlePlanUpdate = (updatedPlan: WorkoutPlan) => {
    setWorkoutPlan(updatedPlan);
    saveWorkoutPlan(updatedPlan);
  };

  if (loading || !workoutPlan) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-6 h-6 text-blue-500" />
              <h1 className="text-xl font-bold">EOS Gym Tracker</h1>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block bg-gray-800 border-t border-gray-700 md:border-t-0`}>
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row md:gap-1">
                <button
                  onClick={() => { setCurrentView('day'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-4 py-3 ${
                    currentView === 'day'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <Dumbbell className="w-5 h-5" />
                  <span>Today</span>
                </button>
                <button
                  onClick={() => { setCurrentView('progress'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-4 py-3 ${
                    currentView === 'progress'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <TrendingUp className="w-5 h-5" />
                  <span>Progress</span>
                </button>
                <button
                  onClick={() => { setCurrentView('editor'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-4 py-3 ${
                    currentView === 'editor'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <Edit className="w-5 h-5" />
                  <span>Edit Plan</span>
                </button>
                <button
                  onClick={() => { setCurrentView('settings'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2 px-4 py-3 ${
                    currentView === 'settings'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </button>
              </div>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {currentView === 'day' && <DayView workoutPlan={workoutPlan} />}
          {currentView === 'progress' && <ProgressView workoutPlan={workoutPlan} />}
          {currentView === 'editor' && (
            <EditorView workoutPlan={workoutPlan} onUpdate={handlePlanUpdate} />
          )}
          {currentView === 'settings' && (
            <SettingsView workoutPlan={workoutPlan} onUpdate={handlePlanUpdate} />
          )}
        </main>
      </div>

      {showFirstRun && (
        <FirstRunDialog
          onClose={() => {
            setShowFirstRun(false);
            localStorage.setItem('hasSeenFirstRun', 'true');
          }}
          workoutPlan={workoutPlan}
          onUpdate={handlePlanUpdate}
        />
      )}
    </>
  );
}
