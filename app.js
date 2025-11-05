const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

function validateEmail(value) {
  return /\S+@\S+\.\S+/.test(value);
}

function shake(el) {
  el.style.transition = 'transform 120ms ease';
  el.style.transform = 'translateX(4px)';
  setTimeout(() => { el.style.transform = 'translateX(-4px)'; }, 120);
  setTimeout(() => { el.style.transform = 'translateX(0)'; }, 240);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let ok = true;

  if (!validateEmail(emailInput.value)) {
    emailError.textContent = 'Enter a valid email';
    shake(emailInput);
    ok = false;
  } else {
    emailError.textContent = '';
  }

  if ((passwordInput.value || '').length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters';
    shake(passwordInput);
    ok = false;
  } else {
    passwordError.textContent = '';
  }

  if (!ok) return;

  // Simulate an async login with a small playful animation
  const btn = form.querySelector('.btn.primary');
  const original = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Signing in…';
  btn.style.opacity = '0.85';
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = original;
    btn.style.opacity = '1';
    alert('Signed in (demo). Use Google sign-in for real auth.');
  }, 1000);
});

// Google Identity Services callback
window.handleCredentialResponse = async (response) => {
  try {
    // The response.credential is a JWT. In a real app you send it to your backend for verification.
    const jwt = response.credential;

    const payload = parseJwt(jwt);
    const name = payload && (payload.name || payload.given_name) || 'User';

    // Small animated toast to greet the user
    toast(`Welcome, ${name}!`);
  } catch (e) {
    console.error('Google sign-in failed', e);
    toast('Google sign-in failed. Please try again.', true);
  }
};

function parseJwt (token) {
  const base64Url = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));
  return JSON.parse(jsonPayload);
}

function toast(message, isError = false) {
  let el = document.createElement('div');
  el.textContent = message;
  el.style.position = 'fixed';
  el.style.left = '50%';
  el.style.bottom = '28px';
  el.style.transform = 'translateX(-50%) translateY(16px)';
  el.style.padding = '12px 16px';
  el.style.borderRadius = '12px';
  el.style.background = isError ? '#ef4444' : '#10b981';
  el.style.color = '#fff';
  el.style.boxShadow = '0 10px 30px rgba(0,0,0,.15)';
  el.style.zIndex = '9999';
  el.style.opacity = '0';
  el.style.transition = 'transform .25s ease, opacity .25s ease';
  document.body.appendChild(el);
  requestAnimationFrame(() => {
    el.style.transform = 'translateX(-50%) translateY(0)';
    el.style.opacity = '1';
  });
  setTimeout(() => {
    el.style.transform = 'translateX(-50%) translateY(16px)';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 2600);
}


