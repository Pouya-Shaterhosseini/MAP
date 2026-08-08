export type DirectionResult = {
  dir: 'rtl' | 'ltr';
  textAlign: 'right' | 'left';
};

const PERSIAN_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const ENGLISH_REGEX = /[a-zA-Z]/;

export function getAutoDirection(text: string): DirectionResult {
  if (!text || text.trim().length === 0) {
    return { dir: 'ltr', textAlign: 'left' };
  }

  let persianCount = 0;
  let englishCount = 0;
  let lastLetter: 'persian' | 'english' | null = null;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (PERSIAN_REGEX.test(char)) {
      persianCount++;
      lastLetter = 'persian';
    } else if (ENGLISH_REGEX.test(char)) {
      englishCount++;
      lastLetter = 'english';
    }
  }

  if (persianCount > englishCount) {
    return { dir: 'rtl', textAlign: 'right' };
  } else if (englishCount > persianCount) {
    return { dir: 'ltr', textAlign: 'left' };
  } else {
    // Equal count - last entered letter determines direction
    if (lastLetter === 'persian') {
      return { dir: 'rtl', textAlign: 'right' };
    }
    return { dir: 'ltr', textAlign: 'left' };
  }
}
