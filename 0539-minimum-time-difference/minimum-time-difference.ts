function findMinDifference(timePoints: string[]): number {
    if (timePoints.length > 1440) return 0;
    const seen = new Uint8Array(1440);
    for (const t of timePoints) {
        const mins = ((t.charCodeAt(0) - 48) * 10 + (t.charCodeAt(1) - 48)) * 60
            + (t.charCodeAt(3) - 48) * 10 + (t.charCodeAt(4) - 48);
        if (seen[mins]) return 0;
        seen[mins] = 1;
    }
    let first = -1, prev = -1, best = 1440;
    for (let i = 0; i < 1440; i++) {
        if (!seen[i]) continue;
        if (first === -1) first = i;
        else if (i - prev < best) best = i - prev;
        prev = i;
    }
    return Math.min(best, 1440 - prev + first);
}
