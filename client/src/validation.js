// Client-side checks for quick feedback. The server repeats them and is the authority.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateStep(step, form) {
  const errors = {};
  if (step === 0 && !form.service) {
    errors.service = 'Choose the service you need.';
  }
  if (step === 1) {
    if (form.features.length === 0) errors.features = 'Select at least one item.';
    if (!form.timeline) errors.timeline = 'Choose a timeline.';
    if (!form.budget) errors.budget = 'Choose a budget range.';
  }
  if (step === 2) {
    const name = form.name.trim();
    const description = form.description.trim();
    if (name.length < 2 || name.length > 80) errors.name = 'Enter your name (2 to 80 characters).';
    if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Enter a valid email address.';
    if (form.company.trim().length > 100) errors.company = 'Company name must be 100 characters or fewer.';
    if (description.length < 20 || description.length > 2000) {
      errors.description = 'Describe the project in 20 to 2000 characters.';
    }
  }
  return errors;
}
