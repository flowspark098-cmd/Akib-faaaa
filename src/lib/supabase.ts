import { createClient, SupabaseClient, User } from '@supabase/supabase-js';

function cleanConfigValue(value?: string | null): string {
  if (!value) return '';
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function normalizeSupabaseUrl(rawUrl: string): string {
  const cleaned = cleanConfigValue(rawUrl);
  if (!cleaned) return '';
  if (
    !cleaned.startsWith('https://') &&
    !cleaned.startsWith('http://') &&
    cleaned.includes('.supabase.co')
  ) {
    return `https://${cleaned}`;
  }
  return cleaned;
}

function isValidSupabaseConfig(url: string, key: string): boolean {
  return Boolean(
    url &&
      key &&
      !key.startsWith('sb_secret_') &&
      (url.startsWith('https://') || url.startsWith('http://'))
  );
}

function buildSupabaseClient(url: string, key: string): SupabaseClient {
  return createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

const buildTimeUrl = normalizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL || '');
const buildTimeKey = cleanConfigValue(
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    ''
);

let activeClient: SupabaseClient | null = isValidSupabaseConfig(buildTimeUrl, buildTimeKey)
  ? buildSupabaseClient(buildTimeUrl, buildTimeKey)
  : null;

export let isSupabaseConfigured = Boolean(activeClient);
export let supabase: SupabaseClient | null = activeClient;

let inflightConfigPromise: Promise<SupabaseClient | null> | null = null;
let lastConfigErrorMessage =
  'Supabase কনফিগার করা হয়নি। Settings > Secrets-এ VITE_SUPABASE_URL ও VITE_SUPABASE_ANON_KEY যুক্ত করুন।';

interface PublicConfigResponse {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  hasUrl?: boolean;
  hasKey?: boolean;
  configured?: boolean;
  keyWarning?: string | null;
}

export async function ensureSupabaseClient(): Promise<SupabaseClient | null> {
  if (activeClient) return activeClient;
  if (inflightConfigPromise) return inflightConfigPromise;

  inflightConfigPromise = (async () => {
    try {
      const resp = await fetch('/api/public-config', { cache: 'no-store' });
      if (!resp.ok) {
        return null;
      }
      const data = (await resp.json()) as PublicConfigResponse;
      const runtimeUrl = normalizeSupabaseUrl(data.supabaseUrl || '');
      const runtimeKey = cleanConfigValue(data.supabaseAnonKey || '');

      if (data.keyWarning === 'secret_key_used') {
        lastConfigErrorMessage =
          'ভুলবশত Supabase Secret Key (sb_secret_...) যুক্ত হয়েছে। অনুগ্রহ করে Publishable Key (sb_publishable_...) ব্যবহার করুন।';
        return null;
      }

      if (!isValidSupabaseConfig(runtimeUrl, runtimeKey)) {
        if (data.hasUrl && !data.hasKey) {
          lastConfigErrorMessage =
            'Supabase URL পাওয়া গেছে, কিন্তু Settings > Secrets-এ VITE_SUPABASE_ANON_KEY পাওয়া যায়নি।';
        } else if (!data.hasUrl && data.hasKey) {
          lastConfigErrorMessage =
            'Supabase Key পাওয়া গেছে, কিন্তু Settings > Secrets-এ VITE_SUPABASE_URL পাওয়া যায়নি।';
        } else {
          lastConfigErrorMessage =
            'Supabase কনফিগার করা হয়নি। Settings > Secrets-এ VITE_SUPABASE_URL ও VITE_SUPABASE_ANON_KEY যুক্ত করুন।';
        }
        return null;
      }

      activeClient = buildSupabaseClient(runtimeUrl, runtimeKey);
      supabase = activeClient;
      isSupabaseConfigured = true;
      return activeClient;
    } catch {
      return null;
    } finally {
      inflightConfigPromise = null;
    }
  })();

  return inflightConfigPromise;
}

export function mapSupabaseAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid api key') || lower.includes('invalid apikey')) {
    return 'Supabase API Key সঠিক নয়। Project Settings > API Keys থেকে Publishable Key যাচাই করুন।';
  }
  if (lower.includes('invalid login credentials')) {
    return 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।';
  }
  if (lower.includes('user already registered') || lower.includes('already been registered')) {
    return 'এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা হয়েছে। অনুগ্রহ করে লগইন করুন।';
  }
  if (lower.includes('email not confirmed')) {
    return 'আপনার ইমেইল ইনবক্সে পাঠানো কনফার্মেশন লিংকে ক্লিক করে অ্যাকাউন্ট ভেরিফাই করুন।';
  }
  if (lower.includes('password should be at least')) {
    return 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।';
  }
  if (lower.includes('unable to validate email address') || lower.includes('invalid email')) {
    return 'অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।';
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return 'অতিরিক্ত চেষ্টার কারণে সাময়িকভাবে ব্লক করা হয়েছে। কিছুক্ষণ পর চেষ্টা করুন।';
  }
  if (lower.includes('provider is not enabled')) {
    return 'Google লগইন এই মুহূর্তে Supabase ড্যাশবোর্ডে চালু করা হয়নি। ইমেইল ও পাসওয়ার্ড ব্যবহার করুন।';
  }
  return message || 'অ্যাকাউন্ট যাচাই করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।';
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ user: User | null; error: string | null }> {
  const client = await ensureSupabaseClient();
  if (!client) {
    return {
      user: null,
      error: lastConfigErrorMessage,
    };
  }
  const { data, error } = await client.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) {
    return { user: null, error: mapSupabaseAuthError(error.message) };
  }
  return { user: data.user, error: null };
}

export async function signUpWithEmail(params: {
  email: string;
  password: string;
  fullName: string;
}): Promise<{ user: User | null; needsEmailConfirmation: boolean; error: string | null }> {
  const client = await ensureSupabaseClient();
  if (!client) {
    return {
      user: null,
      needsEmailConfirmation: false,
      error: lastConfigErrorMessage,
    };
  }
  const { data, error } = await client.auth.signUp({
    email: params.email.trim(),
    password: params.password,
    options: {
      data: {
        full_name: params.fullName.trim(),
        trial_started_at: Date.now(),
      },
      emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
    },
  });
  if (error) {
    return { user: null, needsEmailConfirmation: false, error: mapSupabaseAuthError(error.message) };
  }
  const needsEmailConfirmation = Boolean(data.user && !data.session);
  return { user: data.user, needsEmailConfirmation, error: null };
}

export async function signInWithGoogle(): Promise<{ error: string | null }> {
  const client = await ensureSupabaseClient();
  if (!client) {
    return {
      error: lastConfigErrorMessage,
    };
  }
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}${window.location.pathname}`,
    },
  });
  if (error) {
    return { error: mapSupabaseAuthError(error.message) };
  }
  return { error: null };
}

export async function sendPasswordReset(email: string): Promise<{ error: string | null }> {
  const client = await ensureSupabaseClient();
  if (!client) {
    return {
      error: lastConfigErrorMessage,
    };
  }
  const { error } = await client.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: `${window.location.origin}${window.location.pathname}`,
  });
  if (error) {
    return { error: mapSupabaseAuthError(error.message) };
  }
  return { error: null };
}

export async function signOutUser(): Promise<void> {
  const client = await ensureSupabaseClient();
  if (!client) return;
  await client.auth.signOut();
}
