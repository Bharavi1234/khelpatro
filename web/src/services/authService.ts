import {
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './firebase';
import type { AdminUser, UserRole } from '../data/types';

const DEMO_SESSION_KEY = 'khelpatro_demo_admin_session';

export async function resolveUserRole(user: User): Promise<UserRole> {
  if (!db) return 'user';
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      const role = snap.data().role as UserRole | undefined;
      if (role && ['super_admin', 'editor', 'scorekeeper', 'user'].includes(role)) {
        return role;
      }
    }
  } catch {
    // Default safely to least-privilege role
  }
  return 'user';
}

export function subscribeToAuth(callback: (user: AdminUser | null) => void): () => void {
  if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        callback(null);
        return;
      }
      const role = await resolveUserRole(fbUser);
      callback({
        uid: fbUser.uid,
        email: fbUser.email || '',
        displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'Admin',
        role,
        isDemoSession: false,
      });
    });
  }

  // Local preview mode when Firebase env vars are not yet configured
  try {
    const raw = localStorage.getItem(DEMO_SESSION_KEY);
    if (raw) {
      callback(JSON.parse(raw) as AdminUser);
    } else {
      callback(null);
    }
  } catch {
    callback(null);
  }
  return () => {};
}

export async function signInWithFirebase(email: string, password: string): Promise<AdminUser> {
  if (!auth) throw new Error('Firebase is not configured.');
  const cred = await signInWithEmailAndPassword(auth, email, password);
  const role = await resolveUserRole(cred.user);
  return {
    uid: cred.user.uid,
    email: cred.user.email || email,
    displayName: cred.user.displayName || email.split('@')[0],
    role,
    isDemoSession: false,
  };
}

export function signInDemoAdmin(role: UserRole = 'super_admin'): AdminUser {
  const demoUser: AdminUser = {
    uid: `demo-${role}`,
    email: `${role}@khelpatro.demo`,
    displayName:
      role === 'super_admin'
        ? 'KhelPatro Admin (Demo)'
        : role === 'editor'
          ? 'News Editor (Demo)'
          : 'Live Scorekeeper (Demo)',
    role,
    isDemoSession: true,
  };
  localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export async function signOutAdmin(): Promise<void> {
  localStorage.removeItem(DEMO_SESSION_KEY);
  if (isFirebaseConfigured && auth) {
    await fbSignOut(auth);
  }
}

export function canPerform(
  role: UserRole | undefined,
  action: 'manage_news' | 'manage_fixtures' | 'manage_tournaments' | 'manage_calendar' | 'manage_notifications' | 'manage_categories'
): boolean {
  if (!role || role === 'user') return false;
  if (role === 'super_admin') return true;
  if (role === 'editor') return true;
  if (role === 'scorekeeper') {
    return action === 'manage_fixtures' || action === 'manage_calendar';
  }
  return false;
}
