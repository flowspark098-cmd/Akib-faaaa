import React, { useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User as UserIcon,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  sendPasswordReset,
} from '../lib/supabase';

interface AuthPageProps {
  onBack: () => void;
  onAuthSuccess: (user: User) => void;
  hasPendingGeneration?: boolean;
  initialMode?: 'login' | 'signup';
}

export const AuthPage: React.FC<AuthPageProps> = ({
  onBack,
  onAuthSuccess,
  hasPendingGeneration = false,
  initialMode = 'login',
}) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const switchMode = (nextMode: 'login' | 'signup' | 'reset') => {
    setMode(nextMode);
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage('অনুগ্রহ করে আপনার ইমেইল লিখুন।');
      return;
    }

    if (mode === 'reset') {
      setIsLoading(true);
      const { error } = await sendPasswordReset(cleanEmail);
      setIsLoading(false);
      if (error) {
        setErrorMessage(error);
      } else {
        setSuccessMessage(
          'পাসওয়ার্ড রিসেট করার লিংক আপনার ইমেইলে পাঠানো হয়েছে। অনুগ্রহ করে ইনবক্স চেক করুন।'
        );
      }
      return;
    }

    if (password.length < 6) {
      setErrorMessage('পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।');
      return;
    }

    if (mode === 'signup' && !fullName.trim()) {
      setErrorMessage('অনুগ্রহ করে আপনার নাম লিখুন।');
      return;
    }

    setIsLoading(true);
    if (mode === 'login') {
      const { user, error } = await signInWithEmail(cleanEmail, password);
      setIsLoading(false);
      if (error || !user) {
        setErrorMessage(error || 'লগইন করা সম্ভব হয়নি।');
        return;
      }
      onAuthSuccess(user);
    } else {
      const { user, needsEmailConfirmation, error } = await signUpWithEmail({
        email: cleanEmail,
        password,
        fullName,
      });
      setIsLoading(false);
      if (error) {
        setErrorMessage(error);
        return;
      }
      if (needsEmailConfirmation) {
        setSuccessMessage(
          'আপনার অ্যাকাউন্ট তৈরি হয়েছে! ইমেইল ইনবক্সে পাঠানো ভেরিফিকেশন লিংকে ক্লিক করে লগইন করুন।'
        );
        setMode('login');
        return;
      }
      if (user) {
        onAuthSuccess(user);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    setIsGoogleLoading(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setIsGoogleLoading(false);
      setErrorMessage(error);
    }
  };

  return (
    <section className="min-h-[calc(100vh-74px)] bg-[#F7FAFC] py-8 sm:py-12 px-4 flex items-center justify-center">
      <div className="w-full max-w-[430px] bg-white border border-[#E2E8F0] rounded-[12px] shadow-md p-6 sm:p-8 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003366] hover:text-[#FD7F30] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>ফিরুন</span>
          </button>
          <span className="font-display text-sm font-extrabold text-[#003366]">
            Code Karigor
          </span>
        </div>

        {hasPendingGeneration && (
          <p className="text-xs font-semibold text-[#003366] bg-[#FFF7F2] border border-[#FD7F30]/30 rounded-[6px] px-3 py-2 text-center">
            লাইভ পেজ দেখতে লগইন বা সাইন আপ করুন
          </p>
        )}

        {/* Mode Switcher */}
        {mode !== 'reset' ? (
          <div className="grid grid-cols-2 p-1 bg-[#EDF2F7] rounded-[6px] border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`py-2 text-sm font-bold rounded-[4px] transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#003366] shadow-xs'
                  : 'text-[#4A5568] hover:text-[#003366]'
              }`}
            >
              লগইন
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`py-2 text-sm font-bold rounded-[4px] transition-all cursor-pointer ${
                mode === 'signup'
                  ? 'bg-white text-[#003366] shadow-xs'
                  : 'text-[#4A5568] hover:text-[#003366]'
              }`}
            >
              সাইন আপ
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
            <h1 className="font-bn-display text-base font-bold text-[#003366]">
              পাসওয়ার্ড রিসেট
            </h1>
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="text-xs font-bold text-[#FD7F30] hover:underline cursor-pointer"
            >
              লগইন
            </button>
          </div>
        )}

        {/* Google Sign-In */}
        {mode !== 'reset' && (
          <>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading || isLoading}
              className="w-full h-[42px] px-4 bg-white hover:bg-[#F7FAFC] border border-[#CBD5E1] rounded-[5px] text-sm font-bold text-[#1E293B] flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isGoogleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#003366]" />
              ) : (
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
              )}
              <span>Google দিয়ে লগইন</span>
            </button>

            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-[#E2E8F0]" />
              <span className="bg-white px-3 text-xs font-medium text-[#64748B]">অথবা</span>
            </div>
          </>
        )}

        {/* Alerts */}
        {errorMessage && (
          <div className="p-3 rounded-[6px] bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="p-3 rounded-[6px] bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label htmlFor="auth-name" className="block text-xs font-bold text-[#003366]">
                নাম
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="আপনার নাম"
                  className="w-full h-[42px] pl-10 pr-3 bg-white border border-[#CBD5E1] focus:border-[#003366] rounded-[5px] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor="auth-email" className="block text-xs font-bold text-[#003366]">
              ইমেইল
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-[42px] pl-10 pr-3 bg-white border border-[#CBD5E1] focus:border-[#003366] rounded-[5px] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
              />
            </div>
          </div>

          {mode !== 'reset' && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label htmlFor="auth-password" className="block text-xs font-bold text-[#003366]">
                  পাসওয়ার্ড
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => switchMode('reset')}
                    className="text-xs font-semibold text-[#FD7F30] hover:underline cursor-pointer"
                  >
                    ভুলে গেছেন?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="পাসওয়ার্ড"
                  className="w-full h-[42px] pl-10 pr-10 bg-white border border-[#CBD5E1] focus:border-[#003366] rounded-[5px] text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#FD7F30]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#003366] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading || isGoogleLoading}
            className="w-full h-[44px] bg-[#FD7F30] hover:bg-[#003366] text-white text-sm font-bold rounded-[5px] transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>
              {mode === 'reset'
                ? 'রিসেট লিংক পাঠান'
                : mode === 'signup'
                  ? 'সাইন আপ করুন'
                  : 'লগইন করুন'}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
};
