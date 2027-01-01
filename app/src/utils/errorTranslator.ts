export interface FriendlyError {
  errorType: string;
  plainEnglish: string;
  howToFix: string;
}

const ERROR_GUIDE: Array<{
  pattern: RegExp;
  errorType: string;
  plainEnglish: string;
  howToFix: string;
}> = [
  {
    pattern: /SyntaxError/,
    errorType: 'SyntaxError',
    plainEnglish: 'Python could not understand the grammar of your code before running it.',
    howToFix: 'Check for a missing colon (:), unclosed quote (" or \'), or mismatched parentheses ().',
  },
  {
    pattern: /IndentationError|TabError/,
    errorType: 'IndentationError',
    plainEnglish: 'The spaces at the start of a line do not line up with the block above it.',
    howToFix: 'Use 4 spaces consistently inside def, if, for, while, and class blocks.',
  },
  {
    pattern: /NameError/,
    errorType: 'NameError',
    plainEnglish: 'You used a variable or function name that has not been defined yet.',
    howToFix: 'Check for typos in the variable name or make sure it is assigned above the line where you use it.',
  },
  {
    pattern: /TypeError/,
    errorType: 'TypeError',
    plainEnglish: 'You tried an operation on two incompatible types (for example, adding a string and an integer).',
    howToFix: 'Convert values explicitly using int(), float(), or str(), or check the function arguments.',
  },
  {
    pattern: /ValueError/,
    errorType: 'ValueError',
    plainEnglish: 'The type is right, but the value itself is invalid for that operation.',
    howToFix: 'For example, int("abc") fails because "abc" is not a number. Validate or clean the input first.',
  },
  {
    pattern: /ZeroDivisionError/,
    errorType: 'ZeroDivisionError',
    plainEnglish: 'You attempted to divide a number by 0, which is mathematically undefined.',
    howToFix: 'Check that the denominator is not zero before dividing (if divisor != 0:).',
  },
  {
    pattern: /IndexError/,
    errorType: 'IndexError',
    plainEnglish: 'You tried to access a list/tuple position that does not exist.',
    howToFix: 'Remember Python indexing starts at 0, so a 3-item list only has indices 0, 1, and 2.',
  },
  {
    pattern: /KeyError/,
    errorType: 'KeyError',
    plainEnglish: 'You looked up a dictionary key that is not in the dictionary.',
    howToFix: 'Use dict.get(key, default) for safe lookups, or check `if key in my_dict:` first.',
  },
  {
    pattern: /AttributeError/,
    errorType: 'AttributeError',
    plainEnglish: 'That object does not have the method or attribute you tried to call.',
    howToFix: 'Check the object’s actual type (e.g., list has .append(), but str or tuple does not).',
  },
  {
    pattern: /RecursionError/,
    errorType: 'RecursionError',
    plainEnglish: 'A recursive function called itself too many times without reaching a stop condition.',
    howToFix: 'Verify your base case (if n <= 1: return ...) is reachable and moves closer each call.',
  },
  {
    pattern: /AssertionError/,
    errorType: 'AssertionError',
    plainEnglish: 'Your code ran without crashing, but its output did not match the expected test case.',
    howToFix: 'Read the assertion message carefully and test your function with that exact input.',
  },
];

export function translatePythonError(rawError: string): FriendlyError | null {
  for (const entry of ERROR_GUIDE) {
    if (entry.pattern.test(rawError)) {
      return {
        errorType: entry.errorType,
        plainEnglish: entry.plainEnglish,
        howToFix: entry.howToFix,
      };
    }
  }
  return null;
}
