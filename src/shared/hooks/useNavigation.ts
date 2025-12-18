import { useEffect } from 'react';
import type { RefObject } from 'react';
import { useLocation } from 'react-router-dom';

export const useActiveRoute = () => {
  const location = useLocation();
  return (path: string) => location.pathname === path;
};

export const useClickOutside = (
  ref: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onClose: () => void,
  excludeSelector?: string
) => {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isOutsideRef = ref.current && !ref.current.contains(target);
      const isNotExcluded =
        !excludeSelector ||
        !(event.target as HTMLElement).closest(excludeSelector);

      if (isOpen && isOutsideRef && isNotExcluded) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, ref, onClose, excludeSelector]);
};
