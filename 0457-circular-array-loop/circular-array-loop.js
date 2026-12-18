/**
 * @param {number[]} nums
 * @return {boolean}
 */
var circularArrayLoop = function(nums) {
    const n = nums.length;
    const next = (i) => ((i + nums[i]) % n + n) % n;

    for (let i = 0; i < n; i++) {
        if (nums[i] === 0) continue;
        const dir = nums[i] > 0;
        let slow = i, fast = i;

        while (true) {
            const nextSlow = next(slow);
            if ((nums[nextSlow] > 0) !== dir || nums[nextSlow] === 0) break;
            const nextFast1 = next(fast);
            if ((nums[nextFast1] > 0) !== dir || nums[nextFast1] === 0) break;
            const nextFast2 = next(nextFast1);
            if ((nums[nextFast2] > 0) !== dir || nums[nextFast2] === 0) break;

            slow = nextSlow;
            fast = nextFast2;
            if (slow === fast) {
                if (slow !== next(slow)) return true;
                break;
            }
        }

        let cur = i;
        while (nums[cur] !== 0 && (nums[cur] > 0) === dir) {
            const nxt = next(cur);
            nums[cur] = 0;
            cur = nxt;
        }
    }
    return false;
};
