function checkRecord(s: string): boolean {
    let absents = 0;
    let late = 0;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === 'A') {
            absents++;
            if (absents >= 2) return false;
            late = 0;
        } else if (ch === 'L') {
            late++;
            if (late >= 3) return false;
        } else {
            late = 0;
        }
    }
    return true;
}
