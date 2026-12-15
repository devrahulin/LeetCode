var removeDuplicateLetters = function(s) {
    const last = new Int32Array(26);
    for (let i = 0; i < s.length; i++) {
        last[s.charCodeAt(i) - 97] = i;
    }
    const inStack = new Uint8Array(26);
    const stack = [];
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        if (inStack[c]) continue;
        while (stack.length && stack[stack.length - 1] > c && last[stack[stack.length - 1]] > i) {
            inStack[stack.pop()] = 0;
        }
        stack.push(c);
        inStack[c] = 1;
    }
    return stack.map(c => String.fromCharCode(c + 97)).join('');
};
