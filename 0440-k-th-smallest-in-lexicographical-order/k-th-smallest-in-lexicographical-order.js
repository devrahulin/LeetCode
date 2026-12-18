var findKthNumber = function(n, k) {
    const countSteps = (n, p1, p2) => {
        let steps = 0;
        while (p1 <= n) {
            steps += Math.min(n + 1, p2) - p1;
            p1 *= 10;
            p2 *= 10;
        }
        return steps;
    };
    let cur = 1;
    k--;
    while (k > 0) {
        const steps = countSteps(n, cur, cur + 1);
        if (steps <= k) {
            cur++;
            k -= steps;
        } else {
            cur *= 10;
            k--;
        }
    }
    return cur;
};
