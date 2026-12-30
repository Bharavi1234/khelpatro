import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from './firebase';
import type {
  AppNotification,
  CalendarEvent,
  Match,
  NewsArticle,
  SportCategory,
  Tournament,
} from '../data/types';

export interface KhelPatroStoreData {
  matches: Match[];
  news: NewsArticle[];
  tournaments: Tournament[];
  categories: SportCategory[];
  calendarEvents: CalendarEvent[];
  notifications: AppNotification[];
}

const LOCAL_STORAGE_KEY = 'khelpatro_platform_data_v1';

export function loadLocalStore(): Partial<KhelPatroStoreData> | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<KhelPatroStoreData>;
  } catch {
    return null;
  }
}

export function saveLocalStore(data: KhelPatroStoreData): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearLocalStore(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEY);
}

async function fetchCollection<T>(name: string): Promise<T[] | null> {
  if (!isFirebaseConfigured || !db) return null;
  try {
    const snap = await getDocs(collection(db, name));
    if (snap.empty) return null;
    return snap.docs.map((d) => ({ ...(d.data() as T), id: d.id }));
  } catch {
    return null;
  }
}

export async function fetchAllFromFirestore(): Promise<Partial<KhelPatroStoreData> | null> {
  if (!isFirebaseConfigured || !db) return null;
  const [matches, news, tournaments, categories, calendarEvents, notifications] = await Promise.all([
    fetchCollection<Match>('matches'),
    fetchCollection<NewsArticle>('news'),
    fetchCollection<Tournament>('tournaments'),
    fetchCollection<SportCategory>('categories'),
    fetchCollection<CalendarEvent>('calendarEvents'),
    fetchCollection<AppNotification>('notifications'),
  ]);

  if (!matches && !news && !tournaments && !categories && !calendarEvents && !notifications) {
    return null;
  }

  return {
    ...(matches ? { matches } : {}),
    ...(news ? { news } : {}),
    ...(tournaments ? { tournaments } : {}),
    ...(categories ? { categories } : {}),
    ...(calendarEvents ? { calendarEvents } : {}),
    ...(notifications ? { notifications } : {}),
  };
}

export async function upsertDocument<T extends { id: string }>(
  collectionName: 'matches' | 'news' | 'tournaments' | 'categories' | 'calendarEvents' | 'notifications',
  record: T
): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  const { id, ...rest } = record;
  await setDoc(doc(db, collectionName, id), {
    ...rest,
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function deleteDocument(
  collectionName: 'matches' | 'news' | 'tournaments' | 'categories' | 'calendarEvents' | 'notifications',
  id: string
): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await deleteDoc(doc(db, collectionName, id));
}

export async function uploadImageAsset(file: File, folder: 'news' | 'tournaments' = 'news'): Promise<string> {
  if (isFirebaseConfigured && storage) {
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const storageRef = ref(storage, `${folder}/${safeName}`);
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  }

  // Fallback for local preview mode: convert image to Data URL so Admin uploads work immediately
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}
