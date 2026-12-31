import { useEffect } from 'react';
import { profile } from '../data/profile';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${profile.brand}` : `${profile.name} · ${profile.brand}`;
  }, [title]);
}
