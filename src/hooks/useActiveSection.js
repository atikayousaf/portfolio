import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** The id of the home page section being read, or '' when there is none. */
export function useActiveSection(ids) {
  const { pathname } = useLocation();
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      // Sections without a menu link (the contact form) clear the highlight.
      const current = [...document.querySelectorAll('section[id]')]
        .filter((section) => section.getBoundingClientRect().top <= line)
        .pop();
      setActive(current && ids.includes(current.id) ? current.id : '');
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [ids, pathname]);

  return active;
}
