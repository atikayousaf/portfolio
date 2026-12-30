import { useState } from 'react';
import { profile } from '@/data/profile';
import { services } from '@/data/services';
import { buildMailto, composeEnquiry, validateEnquiry } from '@/utils/contact';

const initialValues = { name: '', email: '', service: services[0].title, message: '' };

/**
 * No backend required: with an email configured the visitor's mail app opens
 * with the enquiry filled in. Otherwise the text is copied for LinkedIn.
 */
export function useContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const onChange = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus('');
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    const enquiry = composeEnquiry(values);

    if (profile.email) {
      window.location.href = buildMailto(profile.email, enquiry);
      setStatus('Your email app should open with the message ready. Press send there to deliver it.');
      return;
    }

    // Start both inside the click: browsers block a new tab opened after an `await`.
    const copying = navigator.clipboard?.writeText(`${enquiry.subject}\n\n${enquiry.body}`);
    window.open(profile.linkedin, '_blank', 'noopener');

    try {
      if (!copying) throw new Error('Clipboard unavailable');
      await copying;
      setStatus('Message copied, but not sent yet. Paste it into a LinkedIn message.');
    } catch {
      setStatus('Copying was blocked. Please copy your message and send it through LinkedIn.');
    }
  };

  return { values, errors, status, onChange, onSubmit };
}
