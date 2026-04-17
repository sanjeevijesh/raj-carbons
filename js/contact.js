/* ==========================================
   RAJ CARBON — CONTACT JS (contact.js)
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const successMsg = document.querySelector('.form-success');
  if (!form) return;

  /* ---------- Floating Label for Select ---------- */
  const selectEl = form.querySelector('select');
  if (selectEl) {
    selectEl.addEventListener('change', () => {
      if (selectEl.value) selectEl.classList.add('has-value');
      else selectEl.classList.remove('has-value');
    });
  }

  /* ---------- Validation ---------- */
  function validateField(field) {
    const group = field.closest('.form-group');
    const errorMsg = group.querySelector('.error-msg');
    let valid = true;

    if (field.hasAttribute('required') && !field.value.trim()) {
      valid = false;
      errorMsg.textContent = 'This field is required';
    } else if (field.type === 'email' && field.value.trim()) {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(field.value.trim())) {
        valid = false;
        errorMsg.textContent = 'Please enter a valid email address';
      }
    } else if (field.type === 'tel' && field.value.trim()) {
      const phoneRe = /^[\d\s\+\-\(\)]{7,20}$/;
      if (!phoneRe.test(field.value.trim())) {
        valid = false;
        errorMsg.textContent = 'Please enter a valid phone number';
      }
    }

    if (valid) {
      group.classList.remove('error');
    } else {
      group.classList.add('error');
    }
    return valid;
  }

  /* ---------- Live Validation on Blur ---------- */
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      const group = field.closest('.form-group');
      if (group.classList.contains('error')) validateField(field);
    });
  });

  /* ---------- Form Submit ---------- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;
    form.querySelectorAll('input[required], textarea[required], select[required]').forEach(field => {
      if (!validateField(field)) allValid = false;
    });
    // Also validate non-required fields that have values
    form.querySelectorAll('input:not([required]), textarea:not([required])').forEach(field => {
      if (field.value.trim()) {
        if (!validateField(field)) allValid = false;
      }
    });

    if (allValid) {
      form.style.display = 'none';
      successMsg.classList.add('show');
      successMsg.innerHTML = `
        <div style="font-size:2.5rem;margin-bottom:12px;">✓</div>
        <h3 style="font-family:var(--font-heading);margin-bottom:8px;color:var(--accent);">Thank You!</h3>
        <p style="color:var(--text-muted);">We'll get back to you within 24 hours.</p>
      `;
    }
  });
});
