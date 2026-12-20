/**
 * @param {string} word
 * @return {boolean}
 */
var detectCapitalUse = function(word) {
    let upper = 0;
    for (let i = 0; i < word.length; i++) {
        if (word[i] >= 'A' && word[i] <= 'Z') upper++;
    }
    return upper === 0 || upper === word.length || (upper === 1 && word[0] >= 'A' && word[0] <= 'Z');
};
