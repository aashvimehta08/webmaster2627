// Admin tool: set a new password for a student (needed for username accounts,
// which have no email to receive a reset link).
//   npm run reset-password -- <username-or-email> <new-password>
// Uses SUPABASE_SECRET_KEY from your local .env. Run it only on your own computer.
import { createClient } from '@supabase/supabase-js';

const USERNAME_DOMAIN = 'users.braingainz.invalid'; // keep in sync with js/auth.js
const [identifier, newPassword] = process.argv.slice(2);

if (!identifier || !newPassword) {
  console.error('Usage: npm run reset-password -- <username-or-email> <new-password>');
  process.exit(1);
}
if (newPassword.length < 8 || !/[A-Za-z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
  console.error('Password must be at least 8 characters with at least one letter and one number.');
  process.exit(1);
}

// Same username encoding as js/auth.js (keep in sync).
const encodeUsername = (u) => 'u' + Array.from(new TextEncoder().encode(
  u.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase()), (b) => b.toString(16).padStart(2, '0')).join('');
const raw = identifier.trim();
const email = raw.includes('@') ? raw.toLowerCase() : `${encodeUsername(raw)}@${USERNAME_DOMAIN}`;
const admin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

let user = null;
for (let page = 1; !user; page++) {
  const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
  if (error) { console.error('Could not list users:', error.message); process.exit(1); }
  user = data.users.find((u) => u.email === email);
  if (data.users.length < 1000) break;
}
if (!user) {
  console.error(`No account found for "${identifier}".`);
  process.exit(1);
}

const { error } = await admin.auth.admin.updateUserById(user.id, { password: newPassword });
if (error) { console.error('Reset failed:', error.message); process.exit(1); }
console.log(`✔ Password updated for "${identifier}". Tell the student their new password and ask them to keep it private.`);
