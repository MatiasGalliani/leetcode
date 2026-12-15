function isValid(s: string): boolean {
  let closingMap = new Map<string, string>([[")", "("], ["]", "["], ["}", "{"]]);
  let stack: string[] = []

  for (const element of s) {
    if (closingMap.has(element)) {
      if (stack.length > 0 && closingMap.get(element) === stack[stack.length - 1]) {
        stack.pop()
      } else {
        return false
      }
    } else {
      stack.push(element)
    }
  }

  if (stack.length === 0) return true;

  return false;
};
