import { openDB, DBSchema, IDBPDatabase } from 'idb';
import type { WorkoutPlan, WorkoutHistory, WeighIn, AppData } from './types';

interface GymTrackerDB extends DBSchema {
  workoutPlan: {
    key: string;
    value: WorkoutPlan;
  };
  history: {
    key: string;
    value: WorkoutHistory;
    indexes: { 'by-date': string };
  };
  weighIns: {
    key: string;
    value: WeighIn;
    indexes: { 'by-date': string };
  };
}

const DB_NAME = 'gym-tracker-db';
const DB_VERSION = 1;

let dbInstance: IDBPDatabase<GymTrackerDB> | null = null;

export async function getDB() {
  if (dbInstance) {
    return dbInstance;
  }

  dbInstance = await openDB<GymTrackerDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('workoutPlan')) {
        db.createObjectStore('workoutPlan');
      }

      if (!db.objectStoreNames.contains('history')) {
        const historyStore = db.createObjectStore('history', { keyPath: 'id' });
        historyStore.createIndex('by-date', 'date');
      }

      if (!db.objectStoreNames.contains('weighIns')) {
        const weighInsStore = db.createObjectStore('weighIns', { keyPath: 'id' });
        weighInsStore.createIndex('by-date', 'date');
      }
    },
  });

  return dbInstance;
}

export async function saveWorkoutPlan(plan: WorkoutPlan) {
  const db = await getDB();
  await db.put('workoutPlan', plan, 'current');
}

export async function getWorkoutPlan(): Promise<WorkoutPlan | null> {
  const db = await getDB();
  return (await db.get('workoutPlan', 'current')) || null;
}

export async function saveWorkoutHistory(history: WorkoutHistory) {
  const db = await getDB();
  await db.put('history', history);
}

export async function getWorkoutHistory(): Promise<WorkoutHistory[]> {
  const db = await getDB();
  return db.getAllFromIndex('history', 'by-date');
}

export async function getWorkoutHistoryByDate(date: string): Promise<WorkoutHistory | null> {
  const db = await getDB();
  const all = await db.getAllFromIndex('history', 'by-date');
  return all.find(h => h.date === date) || null;
}

export async function saveWeighIn(weighIn: WeighIn) {
  const db = await getDB();
  await db.put('weighIns', weighIn);
}

export async function getWeighIns(): Promise<WeighIn[]> {
  const db = await getDB();
  return db.getAllFromIndex('weighIns', 'by-date');
}

export async function exportData(): Promise<AppData> {
  const workoutPlan = await getWorkoutPlan();
  const history = await getWorkoutHistory();
  const weighIns = await getWeighIns();

  return {
    workoutPlan: workoutPlan!,
    history,
    weighIns,
    version: 1,
  };
}

export async function importData(data: AppData) {
  if (data.workoutPlan) {
    await saveWorkoutPlan(data.workoutPlan);
  }

  if (data.history) {
    for (const h of data.history) {
      await saveWorkoutHistory(h);
    }
  }

  if (data.weighIns) {
    for (const w of data.weighIns) {
      await saveWeighIn(w);
    }
  }
}

export async function clearAllData() {
  const db = await getDB();
  await db.clear('workoutPlan');
  await db.clear('history');
  await db.clear('weighIns');
}
