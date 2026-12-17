var removeKdigits = function(num, k) {
    const stack = [];
    for (const c of num) {
        while (k > 0 && stack.length && stack[stack.length - 1] > c) {
            stack.pop();
            k--;
        }
        stack.push(c);
    }
    while (k > 0) {
        stack.pop();
        k--;
    }
    let i = 0;
    while (i < stack.length && stack[i] === '0') i++;
    const res = stack.slice(i).join('');
    return res.length ? res : '0';
};
