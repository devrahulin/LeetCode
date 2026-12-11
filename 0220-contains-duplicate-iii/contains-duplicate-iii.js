var containsNearbyAlmostDuplicate = function(nums, indexDiff, valueDiff) {
    if (valueDiff < 0 || indexDiff <= 0) return false;
    const w = valueDiff + 1;
    const buckets = new Map();
    const getId = (x) => Math.floor(x / w);
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        const id = getId(x);
        if (buckets.has(id)) return true;
        if (buckets.has(id - 1) && Math.abs(x - buckets.get(id - 1)) <= valueDiff) return true;
        if (buckets.has(id + 1) && Math.abs(x - buckets.get(id + 1)) <= valueDiff) return true;
        buckets.set(id, x);
        if (i >= indexDiff) {
            buckets.delete(getId(nums[i - indexDiff]));
        }
    }
    return false;
};
