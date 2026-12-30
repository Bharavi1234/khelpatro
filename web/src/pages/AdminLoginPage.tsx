import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isFirebaseConfigured } from '../services/firebase';
import { signInWithFirebase } from '../services/authService';
import type { UserRole } from '../data/types';
import { KhelPatroLogo } from '../components/KhelPatroLogo';

export const AdminLoginPage: React.FC = () => {
  const { loginDemoAdmin } = useApp();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFirebaseLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithFirebase(email.trim(), password);
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: UserRole) => {
    loginDemoAdmin(role);
    navigate('/admin/dashboard', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F5F7FC] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-5">
        <div className="text-center">
          <Link to="/" className="inline-flex">
            <KhelPatroLogo />
          </Link>
          <h1 className="mt-4 text-2xl font-extrabold text-[#101D3B]">
            KhelPatro Admin Portal
          </h1>
          <p className="mt-1 text-sm text-[#788398]">
            Secure role-based management for news, fixtures, Patro events & results
          </p>
        </div>

        <div className="rounded-3xl border border-[#E2E7F0] bg-white p-6 sm:p-7 shadow-card space-y-5">
          {isFirebaseConfigured ? (
            <form onSubmit={handleFirebaseLogin} className="space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                Firebase Authentication Connected
              </div>

              <div>
                <label className="block text-xs font-bold text-[#101D3B] mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#E2E7F0] bg-[#F8FAFE] px-3.5 text-sm text-[#101D3B] focus:border-[#0752C7] focus:outline-none focus:ring-2 focus:ring-[#0752C7]/15"
                  placeholder="admin@khelpatro.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#101D3B] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#E2E7F0] bg-[#F8FAFE] px-3.5 text-sm text-[#101D3B] focus:border-[#0752C7] focus:outline-none focus:ring-2 focus:ring-[#0752C7]/15"
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-[#FDECEC] px-3.5 py-2.5 text-xs font-semibold text-[#B91C1C]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0752C7] text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#053F9B] disabled:opacity-60"
              >
                <Lock className="h-4 w-4" />
                {loading ? 'Signing in...' : 'Sign In with Firebase'}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#0752C7]/20 bg-[#EBF2FD] p-3.5 text-xs leading-relaxed text-[#101D3B]">
                <strong className="text-[#0752C7]">Firebase Demo Preview Mode:</strong>{' '}
                No <code>.env.local</code> Firebase keys detected. Choose a role below to
                test RBAC workflows locally (changes persist in your browser). Add
                Firebase credentials to enable production Authentication & Firestore.
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('super_admin')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#0752C7] bg-[#0752C7] px-4 py-3 text-left text-white transition-colors hover:bg-[#053F9B]"
                >
                  <div>
                    <div className="text-sm font-bold">Super Admin (Demo)</div>
                    <div className="text-xs text-blue-100">Full access to all modules & settings</div>
                  </div>
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoLogin('editor')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#E2E7F0] bg-[#F8FAFE] px-4 py-3 text-left text-[#101D3B] transition-colors hover:border-[#0752C7]/50 hover:bg-[#EBF2FD]"
                >
                  <div>
                    <div className="text-sm font-bold">Editor (Demo)</div>
                    <div className="text-xs text-[#788398]">News, featured stories, tournaments & fixtures</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoLogin('scorekeeper')}
                  className="flex w-full items-center justify-between rounded-2xl border border-[#E2E7F0] bg-[#F8FAFE] px-4 py-3 text-left text-[#101D3B] transition-colors hover:border-[#0752C7]/50 hover:bg-[#EBF2FD]"
                >
                  <div>
                    <div className="text-sm font-bold">Scorekeeper (Demo)</div>
                    <div className="text-xs text-[#788398]">Live scores, fixtures & calendar events only</div>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#788398] hover:text-[#0752C7]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to KhelPatro website
          </Link>
        </div>
      </div>
    </div>
  );
};
