/**
 * Client-side Form Validation Rules & Field State Rendering.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validationRules = {
  name: {
    inputId: 'client-name',
    errorId: 'error-name',
    validate: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Podaj swoje imię.';
      if (trimmed.length < 2) return 'Imię musi zawierać co najmniej 2 znaki.';
      return '';
    }
  },
  email: {
    inputId: 'client-email',
    errorId: 'error-email',
    validate: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Podaj adres e-mail.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Wpisz poprawny adres e-mail (np. jan@domena.pl).';
      return '';
    }
  },
  subject: {
    inputId: 'project-subject',
    errorId: 'error-subject',
    validate: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Podaj temat wiadomości.';
      if (trimmed.length < 3) return 'Temat musi mieć minimum 3 znaki.';
      return '';
    }
  },
  type: {
    inputId: 'website-type',
    errorId: 'error-type',
    validate: (value) => {
      if (!value) return 'Wybierz rodzaj strony z listy.';
      return '';
    }
  },
  budget: {
    inputId: 'project-budget',
    errorId: 'error-budget',
    validate: (value) => {
      if (!value) return 'Wybierz orientacyjny budżet.';
      return '';
    }
  },
  description: {
    inputId: 'project-description',
    errorId: 'error-description',
    validate: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Opisz krótko swój projekt.';
      if (trimmed.length < 15) return 'Opis projektu powinien zawierać co najmniej 15 znaków.';
      return '';
    }
  }
};

/**
 * Validates a single field and updates UI error messages.
 * @param {string} ruleKey
 * @returns {boolean}
 */
export function validateField(ruleKey) {
  const rule = validationRules[ruleKey];
  if (!rule) return true;

  const input = document.getElementById(rule.inputId);
  const errorEl = document.getElementById(rule.errorId);
  if (!input || !errorEl) return true;

  const errorMessage = rule.validate(input.value);

  if (errorMessage) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = errorMessage;
    return false;
  } else {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    return true;
  }
}

/**
 * Validates all fields in the contact form.
 * @returns {boolean}
 */
export function validateAllFields() {
  let isFormValid = true;
  let firstInvalidInput = null;

  Object.keys(validationRules).forEach((key) => {
    const valid = validateField(key);
    if (!valid) {
      isFormValid = false;
      if (!firstInvalidInput) {
        firstInvalidInput = document.getElementById(validationRules[key].inputId);
      }
    }
  });

  if (firstInvalidInput) {
    firstInvalidInput.focus();
  }

  return isFormValid;
}

/**
 * Clears visual validation classes after successful form reset.
 */
export function resetValidationStates() {
  Object.values(validationRules).forEach((rule) => {
    const input = document.getElementById(rule.inputId);
    const errorEl = document.getElementById(rule.errorId);
    if (input) {
      input.classList.remove('is-invalid', 'is-valid');
      input.removeAttribute('aria-invalid');
    }
    if (errorEl) {
      errorEl.textContent = '';
    }
  });
}