import { useEffect } from 'react';
import { profile } from '@/data/profile';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${profile.name}` : `${profile.name} — ${profile.headline}`;
  }, [title]);
}
