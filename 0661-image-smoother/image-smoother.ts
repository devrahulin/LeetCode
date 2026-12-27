function imageSmoother(img: number[][]): number[][] {
    const m = img.length, n = img[0].length;
    const res: number[][] = Array.from({ length: m }, () => new Array<number>(n));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            let sum = 0, cnt = 0;
            for (let nr = Math.max(0, r - 1); nr <= Math.min(m - 1, r + 1); nr++) {
                for (let nc = Math.max(0, c - 1); nc <= Math.min(n - 1, c + 1); nc++) {
                    sum += img[nr][nc];
                    cnt++;
                }
            }
            res[r][c] = Math.floor(sum / cnt);
        }
    }
    return res;
}
