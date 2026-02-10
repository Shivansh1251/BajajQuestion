function generateFibonacci(n) {
    if (!Number.isInteger(n) || n < 0) {
        throw new Error('Fibonacci input must be a non-negative integer');
    }
    if (n === 0) return [];
    if (n === 1) return [0];
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib;
}

function isPrime(num) {
    if (num < 2) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;
    const sqrt = Math.sqrt(num);
    for (let i = 3; i <= sqrt; i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

function filterPrimes(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('Prime input must be an array');
    }
    if (arr.length === 0) {
        throw new Error('Prime array cannot be empty');
    }
    if (!arr.every(num => Number.isInteger(num))) {
        throw new Error('All elements must be integers');
    }
    return arr.filter(num => isPrime(num));
}

function gcd(a, b) {
    return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

function calculateHCF(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('HCF input must be an array');
    }
    if (arr.length === 0) {
        throw new Error('HCF array cannot be empty');
    }
    if (!arr.every(num => Number.isInteger(num) && num > 0)) {
        throw new Error('All elements must be positive integers');
    }
    return arr.reduce((acc, num) => gcd(acc, num));
}

function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
}

function calculateLCM(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('LCM input must be an array');
    }
    if (arr.length === 0) {
        throw new Error('LCM array cannot be empty');
    }
    if (!arr.every(num => Number.isInteger(num) && num > 0)) {
        throw new Error('All elements must be positive integers');
    }
    return arr.reduce((acc, num) => lcm(acc, num));
}

module.exports = {
    generateFibonacci,
    filterPrimes,
    calculateHCF,
    calculateLCM
};
