function canCompleteCircuit(gas: number[], cost: number[]): number {
    let totalTank = 0;
    let curTank = 0;
    let start = 0;

    for (let i = 0; i < gas.length; i++) {
        const diff = gas[i] - cost[i];
        totalTank += diff;
        curTank += diff;
        if (curTank < 0) {
            start = i + 1;
            curTank = 0;
        }
    }

    return totalTank >= 0 ? start : -1;
}
