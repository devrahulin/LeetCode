/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var complexNumberMultiply = function(num1, num2) {
    const [a, b] = num1.slice(0, -1).split('+').map(Number);
    const [c, d] = num2.slice(0, -1).split('+').map(Number);
    return `${a * c - b * d}+${a * d + b * c}i`;
};
