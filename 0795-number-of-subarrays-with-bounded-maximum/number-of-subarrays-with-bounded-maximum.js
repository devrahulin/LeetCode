var numSubarrayBoundedMax = function(nums, left, right) {
    function count(bound) {
        let res = 0, cur = 0;
        for (const x of nums) {
            if (x <= bound) {
                cur++;
                res += cur;
            } else {
                cur = 0;
            }
        }
        return res;
    }
    return count(right) - count(left - 1);
};
