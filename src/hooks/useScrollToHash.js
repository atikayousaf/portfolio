import { useEffect } from 'react';

/** Scrolls to `#section` links, otherwise to the top of a new page. */
export function useScrollToHash({ pathname, hash, key }) {
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, key]);
}
