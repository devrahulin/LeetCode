class Solution {
    private pos: Map<number, number[]> = new Map();

    constructor(nums: number[]) {
        for (let i = 0; i < nums.length; i++) {
            let arr = this.pos.get(nums[i]);
            if (!arr) {
                arr = [];
                this.pos.set(nums[i], arr);
            }
            arr.push(i);
        }
    }

    pick(target: number): number {
        const arr = this.pos.get(target)!;
        return arr[Math.floor(Math.random() * arr.length)];
    }
}
