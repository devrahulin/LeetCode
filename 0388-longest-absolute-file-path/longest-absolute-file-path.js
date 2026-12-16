var lengthLongestPath = function(input) {
    const pathLen = [0];
    let maxLen = 0;
    for (const line of input.split('\n')) {
        let depth = 0;
        while (line[depth] === '\t') depth++;
        const nameLen = line.length - depth;
        if (line.includes('.')) {
            maxLen = Math.max(maxLen, pathLen[depth] + nameLen);
        } else {
            pathLen[depth + 1] = pathLen[depth] + nameLen + 1;
        }
    }
    return maxLen;
};
