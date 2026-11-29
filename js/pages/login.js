// Connects login.html to the auth API (username + password only).
import { signIn, signUp, signOut, getSession, onAuthChange, displayIdentifier } from '../auth.js';

const $ = (id) => document.getElementById(id);

function show(el, text, kind = '') {
  el.textContent = text;
  el.className = `formMessage ${kind}`.trim();
}

async function busy(button, fn) {
  button.disabled = true;
  try { return await fn(); } finally { button.disabled = false; }
}

// Only allow redirects back to pages on this site.
function nextPage() {
  const next = new URLSearchParams(window.location.search).get('next');
  return next && next.startsWith('/') && !next.startsWith('//') ? next : 'modules.html';
}

async function renderSignedIn() {
  const { data } = await getSession();
  const panel = $('signedInPanel');
  if (data.user) {
    $('signedInName').textContent = displayIdentifier(data.user);
    panel.hidden = false;
  } else {
    panel.hidden = true;
  }
}

// ---- Login ----
$('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('loginMessage');
  const button = e.submitter || $('loginForm').querySelector('button[type=submit]');
  show(msg, 'Logging in…');
  const { error } = await busy(button, () => signIn({
    username: $('loginUsername').value,
    password: $('loginPassword').value,
  }));
  if (error) return show(msg, error.message, 'error');
  show(msg, 'Logged in! Redirecting…', 'success');
  window.location.href = nextPage();
});

// ---- Sign up ----
$('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const msg = $('signupMessage');
  const button = e.submitter || $('signupForm').querySelector('button[type=submit]');
  show(msg, 'Creating your account…');
  const { error } = await busy(button, () => signUp({
    username: $('signupUsername').value,
    password: $('signupPassword').value,
    confirmPassword: $('signupConfirmPassword').value,
  }));
  if (error) return show(msg, error.message, 'error');
  $('signupForm').reset();
  show(msg, 'Account created! Taking you to your modules…', 'success');
  window.location.href = nextPage();
});

// ---- Log out ----
$('logoutButton').addEventListener('click', async () => {
  await signOut();
  show($('loginMessage'), 'You have been logged out.', 'success');
});

// ---- Show "Logged in as …" when a session exists ----
onAuthChange((event) => {
  if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || event === 'INITIAL_SESSION') renderSignedIn();
});
