export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const isNumericInput = (value: string): boolean => {
  return /^\d*$/.test(value);
};

export const parseClipboardData = (
  data: string,
  maxLength: number
): string[] => {
  const cleaned = data.slice(0, maxLength);

  if (!isNumericInput(cleaned)) {
    return [];
  }

  return cleaned
    .split('')
    .concat(Array(maxLength).fill(''))
    .slice(0, maxLength);
};

export const getNextFocusIndex = (
  currentIndex: number,
  maxIndex: number,
  direction: 'next' | 'prev'
): number => {
  if (direction === 'next') {
    return Math.min(currentIndex + 1, maxIndex);
  }
  return Math.max(currentIndex - 1, 0);
};
