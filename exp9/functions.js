// Functions shared by functions.html (9a) and buttons.html (9b)

// Convert typed text to a whole number from 0 to 1000000; anything else gives NaN
function toNumber(text) {
  if (text === null || text.trim() === "") {
    return NaN;
  }
  let n = Number(text);
  if (!Number.isInteger(n) || n < 0 || n > 1000000) {
    return NaN;
  }
  return n;
}

// n! = 1 x 2 x 3 x ... x n, and 0! = 1
function factorial(n) {
  if (n > 170) {
    return "too large for a JavaScript number (the limit is 170!)";
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result = result * i;
  }
  return result;
}

// Fibonacci terms up to n: each term is the sum of the two before it
function fibonacci(n) {
  let series = [];
  let a = 0;
  let b = 1;
  while (a <= n) {
    series.push(a);
    let next = a + b;
    a = b;
    b = next;
  }
  return series.join(", ");
}

// A prime number is divisible only by 1 and itself
function isPrime(n) {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}

// Prime numbers up to n: test every number from 2 to n with isPrime()
function primes(n) {
  let list = [];
  for (let i = 2; i <= n; i++) {
    if (isPrime(i)) {
      list.push(i);
    }
  }
  return list.length > 0 ? list.join(", ") : "none";
}

// Build the number backwards, one digit at a time
function reverseNumber(n) {
  let reversed = 0;
  while (n > 0) {
    reversed = reversed * 10 + n % 10;
    n = Math.floor(n / 10);
  }
  return reversed;
}

// A palindrome reads the same backwards
function palindrome(n) {
  if (reverseNumber(n) === n) {
    return n + " is a palindrome";
  }
  return n + " is NOT a palindrome";
}
