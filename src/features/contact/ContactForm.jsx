import Button from '@/components/ui/Button';
import { profile } from '@/data/profile';
import { services } from '@/data/services';
import FormField from './FormField';
import { useContactForm } from './useContactForm';
import styles from './Contact.module.css';

export default function ContactForm() {
  const { values, errors, status, onChange, onSubmit } = useContactForm();
  const bind = (name) => ({ name, value: values[name], error: errors[name], onChange });

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <FormField label="Your name" autoComplete="name" {...bind('name')} />
      <FormField label="Email" type="email" autoComplete="email" {...bind('email')} />
      <FormField label="I’m interested in" as="select" {...bind('service')}>
        {services.map((service) => (
          <option key={service.id}>{service.title}</option>
        ))}
      </FormField>
      <FormField label="About your brand" as="textarea" rows={4} {...bind('message')} />

      <Button type="submit" variant="accent" icon="send">
        {profile.email ? 'Send enquiry' : 'Copy & open LinkedIn'}
      </Button>
      <p className={styles.status} role="status">
        {status}
      </p>
    </form>
  );
}
