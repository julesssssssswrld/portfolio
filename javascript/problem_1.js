function isValidParentheses(str) {
  const stack = [];
  const matchingBrackets = {
    ')': '(',
    ']': '[',
    '}': '{'
  };

  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (char === '(' || char === '[' || char === '{') {
      stack.push(char);
    } else {
      if (stack.length === 0) {
        return false;
      }

      const top = stack.pop();
      if (top !== matchingBrackets[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

console.log('--- Problem 1: Valid Parentheses ---');
console.log('isValidParentheses("()")       →', isValidParentheses('()'));
console.log('isValidParentheses("()[]{}")   →', isValidParentheses('()[]{}'));
console.log('isValidParentheses("(]")       →', isValidParentheses('(]'));
console.log('isValidParentheses("([)]")     →', isValidParentheses('([)]'));
console.log('isValidParentheses("{[]}")     →', isValidParentheses('{[]}'));
