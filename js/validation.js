(function () {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const NAME_REGEX = /^[a-zA-Z\s'-]{2,60}$/;
  const PHONE_ALLOWED_REGEX = /^[+\d\s()-]{7,20}$/;

  function setFieldState(input, errorEl, message) {
    const group = input.closest('.form-group');
    if (!group || !errorEl) return;

    if (message) {
      group.classList.add('has-error');
      group.classList.remove('is-valid');
      errorEl.textContent = message;
    } else {
      group.classList.remove('has-error');
      group.classList.add('is-valid');
      errorEl.textContent = '';
    }
  }

  // Toggle password visibility
  document.querySelectorAll('.toggle-password').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isPassword = target.type === 'password';
      target.type = isPassword ? 'text' : 'password';
      btn.textContent = isPassword ? 'Hide' : 'Show';
      btn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  });

  // Sign Up form validation
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    const nameInput = document.getElementById('signupName');
    const emailInput = document.getElementById('signupEmail');
    const phoneInput = document.getElementById('signupPhone');
    const passwordInput = document.getElementById('signupPassword');
    const confirmInput = document.getElementById('signupConfirmPassword');

    const nameError = document.getElementById('signupNameError');
    const emailError = document.getElementById('signupEmailError');
    const phoneError = document.getElementById('signupPhoneError');
    const passwordError = document.getElementById('signupPasswordError');
    const confirmError = document.getElementById('signupConfirmPasswordError');

    function validateName() {
      const val = nameInput.value.trim();
      if (!val) return setFieldState(nameInput, nameError, 'Full name is required.'), false;
      if (val.length < 2) return setFieldState(nameInput, nameError, 'Name must be at least 2 characters long.'), false;
      if (!NAME_REGEX.test(val)) return setFieldState(nameInput, nameError, 'Use letters, spaces, hyphens, or apostrophes only.'), false;
      setFieldState(nameInput, nameError, '');
      return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      if (!val) return setFieldState(emailInput, emailError, 'Email address is required.'), false;
      if (!EMAIL_REGEX.test(val)) return setFieldState(emailInput, emailError, 'Please enter a valid email address.'), false;
      setFieldState(emailInput, emailError, '');
      return true;
    }

    function validatePhone() {
      const val = phoneInput.value.trim();
      const digits = val.replace(/\D/g, '');
      if (!val) return setFieldState(phoneInput, phoneError, 'Phone number is required.'), false;
      if (!PHONE_ALLOWED_REGEX.test(val) || digits.length < 10 || digits.length > 15) {
        return setFieldState(phoneInput, phoneError, 'Enter a valid phone number (10 to 15 digits).'), false;
      }
      setFieldState(phoneInput, phoneError, '');
      return true;
    }

    function validatePassword() {
      const val = passwordInput.value;
      if (!val) return setFieldState(passwordInput, passwordError, 'Password is required.'), false;
      if (val.length < 8) return setFieldState(passwordInput, passwordError, 'Password must be at least 8 characters.'), false;
      if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(val)) {
        return setFieldState(passwordInput, passwordError, 'Include uppercase, lowercase, and at least one number.'), false;
      }
      setFieldState(passwordInput, passwordError, '');
      return true;
    }

    function validateConfirmPassword() {
      const val = confirmInput.value;
      if (!val) return setFieldState(confirmInput, confirmError, 'Please confirm your password.'), false;
      if (val !== passwordInput.value) {
        return setFieldState(confirmInput, confirmError, 'Passwords do not match.'), false;
      }
      setFieldState(confirmInput, confirmError, '');
      return true;
    }

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('blur', validatePhone);
    passwordInput.addEventListener('blur', () => {
      validatePassword();
      if (confirmInput.value) validateConfirmPassword();
    });
    confirmInput.addEventListener('input', () => {
      if (confirmInput.value || confirmError.textContent) validateConfirmPassword();
    });

    signupForm.addEventListener('submit', (e) => {
      const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validatePassword(),
        validateConfirmPassword()
      ];
      if (checks.includes(false)) {
        e.preventDefault();
      }
    });
  }

  // Login form validation
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const emailError = document.getElementById('loginEmailError');
    const passwordError = document.getElementById('loginPasswordError');

    function validateLoginEmail() {
      const val = emailInput.value.trim();
      if (!val) return setFieldState(emailInput, emailError, 'Email address is required.'), false;
      if (!EMAIL_REGEX.test(val)) return setFieldState(emailInput, emailError, 'Please enter a valid email address.'), false;
      setFieldState(emailInput, emailError, '');
      return true;
    }

    function validateLoginPassword() {
      const val = passwordInput.value;
      if (!val) return setFieldState(passwordInput, passwordError, 'Password is required.'), false;
      setFieldState(passwordInput, passwordError, '');
      return true;
    }

    emailInput.addEventListener('blur', validateLoginEmail);
    passwordInput.addEventListener('blur', validateLoginPassword);

    loginForm.addEventListener('submit', (e) => {
      const okEmail = validateLoginEmail();
      const okPass = validateLoginPassword();
      if (!okEmail || !okPass) {
        e.preventDefault();
      }
    });
  }
})();
