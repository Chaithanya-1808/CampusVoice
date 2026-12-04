/**
 * Animated Split-Screen Login & Signup Page Logic
 * Handles sliding transitions, form validation, password visibility, and notifications.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const container = document.getElementById('container');
  const signUpBtn = document.getElementById('signUpBtn');
  const signInBtn = document.getElementById('signInBtn');
  const signInForm = document.getElementById('signInForm');
  const signUpForm = document.getElementById('signUpForm');
  const toast = document.getElementById('toast');
  const forgotPasswordLink = document.getElementById('forgotPasswordLink');
  
  // Mobile Switch Buttons (if present)
  const mobileSignUpBtn = document.getElementById('mobileSignUpBtn');
  const mobileSignInBtn = document.getElementById('mobileSignInBtn');

  // Input Elements
  const signInEmail = document.getElementById('signInEmail');
  const signInPassword = document.getElementById('signInPassword');
  const signUpName = document.getElementById('signUpName');
  const signUpEmail = document.getElementById('signUpEmail');
  const signUpPassword = document.getElementById('signUpPassword');

  // Error Elements
  const signInEmailError = document.getElementById('signInEmailError');
  const signInPasswordError = document.getElementById('signInPasswordError');
  const signUpNameError = document.getElementById('signUpNameError');
  const signUpEmailError = document.getElementById('signUpEmailError');
  const signUpPasswordError = document.getElementById('signUpPasswordError');

  // ==========================================
  // 1. Sliding Panel Transition Controls
  // ==========================================
  const activateSignUp = () => {
    container.classList.add('right-panel-active');
    clearAllErrors();
  };

  const activateSignIn = () => {
    container.classList.remove('right-panel-active');
    clearAllErrors();
  };

  if (signUpBtn) signUpBtn.addEventListener('click', activateSignUp);
  if (signInBtn) signInBtn.addEventListener('click', activateSignIn);
  if (mobileSignUpBtn) mobileSignUpBtn.addEventListener('click', activateSignUp);
  if (mobileSignInBtn) mobileSignInBtn.addEventListener('click', activateSignIn);

  // ==========================================
  // 2. Password Visibility Toggle
  // ==========================================
  const togglePasswordBtns = document.querySelectorAll('.toggle-password');
  togglePasswordBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const group = btn.closest('.password-group');
      
      if (!input || !group) return;

      if (input.type === 'password') {
        input.type = 'text';
        group.classList.add('show-password');
        btn.setAttribute('aria-label', 'Hide password');
      } else {
        input.type = 'password';
        group.classList.remove('show-password');
        btn.setAttribute('aria-label', 'Show password');
      }
    });
  });

  // ==========================================
  // 3. Validation Helpers
  // ==========================================
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).trim().toLowerCase());
  };

  const setFieldError = (input, errorElement, message) => {
    const group = input.closest('.input-group');
    if (group) group.classList.add('has-error');
    if (errorElement) errorElement.textContent = message;
    input.setAttribute('aria-invalid', 'true');
  };

  const clearFieldError = (input, errorElement) => {
    const group = input.closest('.input-group');
    if (group) group.classList.remove('has-error');
    if (errorElement) errorElement.textContent = '';
    input.removeAttribute('aria-invalid');
  };

  const clearAllErrors = () => {
    [signInEmail, signInPassword, signUpName, signUpEmail, signUpPassword].forEach((input) => {
      if (input) {
        const group = input.closest('.input-group');
        if (group) group.classList.remove('has-error');
        input.removeAttribute('aria-invalid');
      }
    });
    [signInEmailError, signInPasswordError, signUpNameError, signUpEmailError, signUpPasswordError].forEach((err) => {
      if (err) err.textContent = '';
    });
  };

  // Real-time error clearing when user types
  if (signInEmail) {
    signInEmail.addEventListener('input', () => clearFieldError(signInEmail, signInEmailError));
  }
  if (signInPassword) {
    signInPassword.addEventListener('input', () => clearFieldError(signInPassword, signInPasswordError));
  }
  if (signUpName) {
    signUpName.addEventListener('input', () => clearFieldError(signUpName, signUpNameError));
  }
  if (signUpEmail) {
    signUpEmail.addEventListener('input', () => clearFieldError(signUpEmail, signUpEmailError));
  }
  if (signUpPassword) {
    signUpPassword.addEventListener('input', () => clearFieldError(signUpPassword, signUpPasswordError));
  }

  // ==========================================
  // 4. Toast Notification System
  // ==========================================
  let toastTimeout;
  const showToast = (message, type = 'success') => {
    if (!toast) return;
    clearTimeout(toastTimeout);
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    toastTimeout = setTimeout(() => {
      toast.className = 'toast';
    }, 3500);
  };

  // ==========================================
  // 5. Sign In Form Submission
  // ==========================================
  if (signInForm) {
    signInForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const emailVal = signInEmail.value.trim();
      const passwordVal = signInPassword.value;

      if (!emailVal) {
        setFieldError(signInEmail, signInEmailError, 'E-mail is required');
        isValid = false;
      } else if (!validateEmail(emailVal)) {
        setFieldError(signInEmail, signInEmailError, 'Please enter a valid e-mail address');
        isValid = false;
      } else {
        clearFieldError(signInEmail, signInEmailError);
      }

      if (!passwordVal) {
        setFieldError(signInPassword, signInPasswordError, 'Password is required');
        isValid = false;
      } else if (passwordVal.length < 6) {
        setFieldError(signInPassword, signInPasswordError, 'Password must be at least 6 characters');
        isValid = false;
      } else {
        clearFieldError(signInPassword, signInPasswordError);
      }

      if (isValid) {
        const submitBtn = document.getElementById('signInSubmitBtn');
        const origText = submitBtn.textContent;
        submitBtn.textContent = 'SIGNING IN...';
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.textContent = origText;
          submitBtn.disabled = false;
          showToast(`Welcome back, ${emailVal.split('@')[0]}!`, 'success');
          signInForm.reset();
        }, 800);
      }
    });
  }

  // ==========================================
  // 6. Sign Up Form Submission
  // ==========================================
  if (signUpForm) {
    signUpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameVal = signUpName.value.trim();
      const emailVal = signUpEmail.value.trim();
      const passwordVal = signUpPassword.value;

      if (!nameVal) {
        setFieldError(signUpName, signUpNameError, 'Name is required');
        isValid = false;
      } else if (nameVal.length < 2) {
        setFieldError(signUpName, signUpNameError, 'Name must be at least 2 characters');
        isValid = false;
      } else {
        clearFieldError(signUpName, signUpNameError);
      }

      if (!emailVal) {
        setFieldError(signUpEmail, signUpEmailError, 'E-mail is required');
        isValid = false;
      } else if (!validateEmail(emailVal)) {
        setFieldError(signUpEmail, signUpEmailError, 'Please enter a valid e-mail address');
        isValid = false;
      } else {
        clearFieldError(signUpEmail, signUpEmailError);
      }

      if (!passwordVal) {
        setFieldError(signUpPassword, signUpPasswordError, 'Password is required');
        isValid = false;
      } else if (passwordVal.length < 6) {
        setFieldError(signUpPassword, signUpPasswordError, 'Password must be at least 6 characters');
        isValid = false;
      } else {
        clearFieldError(signUpPassword, signUpPasswordError);
      }

      if (isValid) {
        const submitBtn = document.getElementById('signUpSubmitBtn');
        const origText = submitBtn.textContent;
        submitBtn.textContent = 'CREATING ACCOUNT...';
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.textContent = origText;
          submitBtn.disabled = false;
          showToast(`Account created successfully for ${nameVal}!`, 'success');
          signUpForm.reset();
          // Automatically transition back to Sign In after successful registration
          setTimeout(() => {
            activateSignIn();
          }, 1200);
        }, 800);
      }
    });
  }

  // ==========================================
  // 7. Social Buttons Feedback
  // ==========================================
  const socialBtns = document.querySelectorAll('.social-btn');
  socialBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const provider = btn.getAttribute('aria-label') || 'Social provider';
      showToast(`Connecting to ${provider}...`, 'success');
    });
  });

  // ==========================================
  // 8. Forgot Password Link
  // ==========================================
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener('click', (e) => {
      e.preventDefault();
      const emailVal = signInEmail.value.trim();
      if (emailVal && validateEmail(emailVal)) {
        showToast(`Reset instructions sent to ${emailVal}`, 'success');
      } else {
        showToast('Please enter your e-mail address to reset password', 'error');
        signInEmail.focus();
      }
    });
  }
});

