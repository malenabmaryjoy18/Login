const DEMO_USER = { username: 'admin', password: 'admin123' };

document.addEventListener('DOMContentLoaded', function () {
  const form      = document.getElementById('loginForm');
  const userInput = document.getElementById('username');
  const passInput = document.getElementById('password');
  const userErr   = document.getElementById('usernameErr');
  const passErr   = document.getElementById('passwordErr');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    [userInput, passInput].forEach(el => el.classList.remove('error'));
    [userErr, passErr].forEach(el => el.classList.remove('show'));

    if (!userInput.value.trim()) {
      userInput.classList.add('error');
      userErr.textContent = 'Username is required.';
      userErr.classList.add('show');
      valid = false;
    }

    if (!passInput.value.trim()) {
      passInput.classList.add('error');
      passErr.textContent = 'Password is required.';
      passErr.classList.add('show');
      valid = false;
    }

    if (!valid) return;

    if (
      userInput.value.trim() === DEMO_USER.username &&
      passInput.value === DEMO_USER.password
    ) {
      showToast('Access granted. Welcome, ' + userInput.value + '!', 'success');
      form.reset();
    } else {
      userInput.classList.add('error');
      passInput.classList.add('error');
      userErr.textContent = 'Invalid username or password.';
      userErr.classList.add('show');
      showToast('Access denied. Invalid credentials.', 'error');
    }
  });

  [userInput, passInput].forEach(el => {
    el.addEventListener('input', function () {
      this.classList.remove('error');
      userErr.classList.remove('show');
      passErr.classList.remove('show');
    });
  });
});

let toastTimer;
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type + ' show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}