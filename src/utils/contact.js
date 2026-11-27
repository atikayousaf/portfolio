const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns an object of field errors; empty when the form is valid. */
export function validateEnquiry({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Tell me a little more (at least 10 characters).';
  return errors;
}

export function composeEnquiry({ name, email, service, message }) {
  return {
    subject: `${service} enquiry from ${name.trim()}`,
    body: `${message.trim()}\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nService: ${service}`,
  };
}

export function buildMailto(to, { subject, body }) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
