(function () {
  if (!window.STRIDELAB_STATIC) return;

  const USERS_KEY = 'stridelab_users';
  const CURRENT_USER_KEY = 'stridelab_current_user';
  const FLASH_KEY = 'stridelab_flash';
  const BASE = window.STRIDELAB_BASE || './';

  function getUsers() {
    try {
      const stored = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      const hasDemo = stored.some((u) => u.email === 'demo@stridelab.com');
      if (!hasDemo) {
        stored.unshift({
          id: 'usr_demo_1',
          name: 'Alex Morgan',
          email: 'demo@stridelab.com',
          phone: '+1 555 234 5678',
          password: 'Stride123'
        });
        localStorage.setItem(USERS_KEY, JSON.stringify(stored));
      }
      return stored;
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function setFlash(type, message) {
    localStorage.setItem(FLASH_KEY, JSON.stringify({ type, message }));
  }

  function consumeFlash() {
    try {
      const raw = localStorage.getItem(FLASH_KEY);
      if (!raw) return null;
      localStorage.removeItem(FLASH_KEY);
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  // Update header actions when logged in
  const currentUser = getCurrentUser();
  const headerActions = document.querySelector('.header-actions');
  if (headerActions && currentUser) {
    const firstName = String(currentUser.name || 'User').split(' ')[0];
    headerActions.innerHTML = '';

    const pill = document.createElement('span');
    pill.className = 'user-pill';
    pill.title = `Signed in as ${currentUser.email}`;
    const dot = document.createElement('span');
    dot.className = 'user-dot';
    pill.appendChild(dot);
    pill.appendChild(document.createTextNode(` Hi, ${firstName}`));

    const logoutBtn = document.createElement('button');
    logoutBtn.type = 'button';
    logoutBtn.className = 'btn btn-outline';
    logoutBtn.textContent = 'Log Out';
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem(CURRENT_USER_KEY);
      window.location.href = `${BASE}index.html`;
    });

    headerActions.appendChild(pill);
    headerActions.appendChild(logoutBtn);
  }

  // Render flash message on landing or login page
  const flash = consumeFlash();
  if (flash) {
    const loginCard = document.querySelector('.auth-card');
    const mainEl = document.querySelector('main');

    if (loginCard && document.getElementById('loginForm')) {
      const alertDiv = document.createElement('div');
      alertDiv.className = `form-alert form-alert-${flash.type === 'error' ? 'error' : 'success'}`;
      alertDiv.setAttribute('role', 'status');
      alertDiv.textContent = flash.message;
      const headerEl = loginCard.querySelector('.auth-card-header');
      if (headerEl) headerEl.insertAdjacentElement('afterend', alertDiv);
    } else if (mainEl) {
      const wrap = document.createElement('div');
      wrap.className = 'container flash-wrap';
      const banner = document.createElement('div');
      banner.className = `flash-banner flash-${flash.type === 'error' ? 'error' : 'success'}`;
      banner.setAttribute('role', 'status');
      const span = document.createElement('span');
      span.textContent = flash.message;
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'flash-close';
      closeBtn.setAttribute('aria-label', 'Dismiss message');
      closeBtn.innerHTML = '&times;';
      closeBtn.addEventListener('click', () => wrap.remove());
      banner.appendChild(span);
      banner.appendChild(closeBtn);
      wrap.appendChild(banner);
      mainEl.prepend(wrap);
    }
  }

  // Handle Sign Up in static mode -> redirect to login.html
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      if (e.defaultPrevented) return;
      e.preventDefault();

      const name = document.getElementById('signupName').value.trim();
      const email = document.getElementById('signupEmail').value.trim().toLowerCase();
      const phone = document.getElementById('signupPhone').value.trim();
      const password = document.getElementById('signupPassword').value;

      const users = getUsers();
      if (users.some((u) => u.email === email)) {
        const emailInput = document.getElementById('signupEmail');
        const emailError = document.getElementById('signupEmailError');
        const group = emailInput.closest('.form-group');
        if (group) {
          group.classList.add('has-error');
          group.classList.remove('is-valid');
        }
        if (emailError) emailError.textContent = 'An account with this email already exists.';
        return;
      }

      users.push({
        id: `usr_${Date.now()}`,
        name,
        email,
        phone,
        password
      });
      saveUsers(users);

      setFlash('success', `Account created for ${email}! Please log in to continue.`);
      window.location.href = `${BASE}login.html`;
    });
  }

  // Handle Log In in static mode -> redirect to index.html
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      if (e.defaultPrevented) return;
      e.preventDefault();

      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const users = getUsers();
      const user = users.find((u) => u.email === email && u.password === password);

      if (!user) {
        let alertDiv = loginForm.parentElement.querySelector('.form-alert-error');
        if (!alertDiv) {
          alertDiv = document.createElement('div');
          alertDiv.className = 'form-alert form-alert-error';
          alertDiv.setAttribute('role', 'alert');
          loginForm.insertAdjacentElement('beforebegin', alertDiv);
        }
        alertDiv.textContent = 'Invalid email or password. Try demo@stridelab.com / Stride123 or sign up.';
        return;
      }

      localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify({ id: user.id, name: user.name, email: user.email })
      );
      setFlash('success', `Welcome back, ${user.name}! You are now logged in.`);
      window.location.href = `${BASE}index.html`;
    });
  }
})();
