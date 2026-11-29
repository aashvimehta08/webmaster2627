// Authentication API for the frontend. Students use a USERNAME + password only.
// Every function returns { data, error }. `error` is null on success, otherwise
// { code, message } where `message` is safe to show to students.
import { supabase, normalizeError, makeError } from './supabase-client.js';

const MIN_PASSWORD = 8;

// Supabase Auth needs an email for every account, so each username is stored as a
// placeholder address on the reserved ".invalid" domain (it can never receive mail).
// Students only ever see and type their username.
export const USERNAME_DOMAIN = 'users.braingainz.invalid';
const USERNAME_MIN = 3;
const USERNAME_MAX = 30;

// Usernames may contain anything (spaces, symbols, any language). They're
// case-insensitive: trimmed, inner spaces collapsed, lower-cased, then hex-encoded so
// the placeholder address is always valid: "Aashvi M" -> "u6161...@users.braingainz.invalid".
function normalizeUsername(value) {
  return (value || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
}
function encodeUsername(normalized) {
  return 'u' + Array.from(new TextEncoder().encode(normalized), (b) => b.toString(16).padStart(2, '0')).join('');
}
function decodeUsername(localPart) {
  if (!/^u([0-9a-f]{2})+$/.test(localPart)) return localPart;
  const bytes = localPart.slice(1).match(/../g).map((h) => parseInt(h, 16));
  return new TextDecoder().decode(new Uint8Array(bytes));
}

/**
 * Turns a username into the placeholder address Supabase uses.
 * @returns {{ email, username } | { error }}
 */
export function resolveUsername(input) {
  const name = normalizeUsername(input);
  const length = Array.from(name).length;
  if (length < USERNAME_MIN || length > USERNAME_MAX || new TextEncoder().encode(name).length > 30) {
    return { error: makeError('invalid_username', `Usernames must be ${USERNAME_MIN}–${USERNAME_MAX} characters long.`) };
  }
  return { email: `${encodeUsername(name)}@${USERNAME_DOMAIN}`, username: name };
}

/** The name to show for a signed-in student (their username, with the capitals they typed). */
export function displayIdentifier(user) {
  if (!user?.email) return '';
  return user.user_metadata?.display_name || decodeUsername(user.email.split('@')[0]);
}

function validatePassword(password, confirmPassword) {
  if (typeof password !== 'string' || password.length < MIN_PASSWORD) {
    return makeError('weak_password', `Password must be at least ${MIN_PASSWORD} characters.`);
  }
  if (password.length > 72) return makeError('weak_password', 'Password must be 72 characters or fewer.');
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return makeError('weak_password', 'Password must include at least one letter and one number.');
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    return makeError('password_mismatch', 'Passwords do not match.');
  }
  return null;
}

/**
 * Create an account and sign the student in. `displayName` defaults to the
 * username as typed. Requires "Confirm email" to be OFF in Supabase.
 * @returns {{ data: { user, session } | null, error }}
 */
export async function signUp({ username, password, confirmPassword, displayName }) {
  const id = resolveUsername(username);
  if (id.error) return { data: null, error: id.error };
  // Display name keeps the capitals the student typed ("Aashvi M"); login is case-insensitive.
  displayName = (displayName || '').trim() || (username || '').trim().replace(/\s+/g, ' ');
  if (displayName.length < 1 || displayName.length > 50) {
    return { data: null, error: makeError('invalid_display_name', 'Display name must be 1–50 characters.') };
  }
  const pwError = validatePassword(password, confirmPassword);
  if (pwError) return { data: null, error: pwError };

  const { data, error } = await supabase.auth.signUp({
    email: id.email,
    password,
    options: { data: { display_name: displayName } },
  });
  if (error) {
    const e = normalizeError(error);
    if (e.code === 'user_already_exists' || e.code === 'email_exists') {
      return { data: null, error: makeError('username_taken', 'That username is already taken. Try another one.') };
    }
    return { data: null, error: e };
  }
  if (!data.session) {
    // Only happens if "Confirm email" was switched back ON in Supabase.
    return { data: null, error: makeError('confirmation_required',
      'Sign-up is not available right now. Please tell your teacher.') };
  }
  return { data: { user: data.user, session: data.session }, error: null };
}

/** Log in with username + password. The session persists across reloads. */
export async function signIn({ username, password }) {
  const id = resolveUsername(username);
  if (id.error) return { data: null, error: id.error };
  if (!password) return { data: null, error: makeError('missing_password', 'Enter your password.') };

  const { data, error } = await supabase.auth.signInWithPassword({ email: id.email, password });
  if (error) {
    const e = normalizeError(error);
    if (e.code === 'invalid_credentials') e.message = 'Incorrect username or password.';
    return { data: null, error: e };
  }

  supabase.rpc('touch_last_active').then(() => {}, () => {}); // best-effort, non-blocking
  return { data: { user: data.user, session: data.session }, error: null };
}

/**
 * Log out. By default only this device/browser is signed out (its session is revoked
 * on the server). Pass { everywhere: true } to sign out on all devices.
 */
export async function signOut({ everywhere = false } = {}) {
  const { error } = await supabase.auth.signOut({ scope: everywhere ? 'global' : 'local' });
  // A missing/expired session still means the user is signed out locally.
  if (error && error.name !== 'AuthSessionMissingError') return { data: null, error: normalizeError(error) };
  return { data: null, error: null };
}

/**
 * Current session from local storage (fast, no network). Use for UI decisions
 * like showing "Log in" vs "Log out". Returns { data: { session, user } }.
 */
export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) return { data: { session: null, user: null }, error: normalizeError(error) };
  return { data: { session: data.session, user: data.session?.user ?? null }, error: null };
}

/** Verified current user (checks with the server). Use before sensitive actions. */
export async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return { data: { user: null }, error: error ? normalizeError(error) : null };
  return { data: { user: data.user }, error: null };
}

/**
 * Page guard: redirects to the login page if nobody is signed in.
 * Call at the top of any page that requires an account. (This is a UX guard;
 * the real protection is Row Level Security in the database.)
 * @returns the user, or null (after starting the redirect)
 */
export async function requireAuth(loginPage = 'login.html') {
  const { data } = await getUser();
  if (!data.user) {
    const next = encodeURIComponent(window.location.pathname + window.location.search);
    window.location.replace(`${loginPage}?next=${next}`);
    return null;
  }
  return data.user;
}

/** Change the signed-in student's password (e.g. from a future account-settings page). */
export async function updatePassword(newPassword, confirmPassword) {
  const pwError = validatePassword(newPassword, confirmPassword);
  if (pwError) return { data: null, error: pwError };
  const { data, error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) return { data: null, error: normalizeError(error) };
  return { data: { user: data.user }, error: null };
}

/**
 * Subscribe to auth changes. Events: 'SIGNED_IN', 'SIGNED_OUT', 'TOKEN_REFRESHED',
 * 'USER_UPDATED', 'INITIAL_SESSION'.
 * @returns a function that unsubscribes.
 */
export function onAuthChange(callback) {
  const { data } = supabase.auth.onAuthStateChange((event, session) => callback(event, session));
  return () => data.subscription.unsubscribe();
}

/** The signed-in student's profile: { id, username, display_name, created_at, last_active_at }. */
export async function getProfile() {
  const { data: { user } } = await getSession();
  if (!user) return { data: null, error: makeError('not_authenticated', 'Please log in to continue.') };
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, created_at, last_active_at')
    .eq('id', user.id)
    .single();
  return {
    data: error ? null : { ...data, username: decodeUsername(user.email.split('@')[0]) },
    error: normalizeError(error),
  };
}

/** Change display name (1–50 characters). */
export async function updateDisplayName(displayName) {
  displayName = (displayName || '').trim();
  if (displayName.length < 1 || displayName.length > 50) {
    return { data: null, error: makeError('invalid_display_name', 'Display name must be 1–50 characters.') };
  }
  const { data: { user } } = await getSession();
  if (!user) return { data: null, error: makeError('not_authenticated', 'Please log in to continue.') };
  const { data, error } = await supabase
    .from('profiles')
    .update({ display_name: displayName })
    .eq('id', user.id)
    .select('id, display_name')
    .single();
  return { data: error ? null : data, error: normalizeError(error) };
}

/** Permanently delete the signed-in account and all its progress. */
export async function deleteAccount() {
  const { error } = await supabase.rpc('delete_my_account');
  if (error) return { data: null, error: normalizeError(error) };
  await supabase.auth.signOut({ scope: 'local' });
  return { data: { deleted: true }, error: null };
}
