import Button from '@/components/ui/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <section className={styles.page}>
      <p aria-hidden="true">404</p>
      <h1>This post got lost in the feed.</h1>
      <Button to="/">Back to home</Button>
    </section>
  );
}
