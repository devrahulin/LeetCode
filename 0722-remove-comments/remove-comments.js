var removeComments = function(source) {
    const res = [];
    let inBlock = false;
    let buf = '';

    for (const line of source) {
        const n = line.length;
        for (let i = 0; i < n; i++) {
            if (!inBlock) {
                if (i + 1 < n && line[i] === '/' && line[i + 1] === '/') {
                    break;
                } else if (i + 1 < n && line[i] === '/' && line[i + 1] === '*') {
                    inBlock = true;
                    i++;
                } else {
                    buf += line[i];
                }
            } else {
                if (i + 1 < n && line[i] === '*' && line[i + 1] === '/') {
                    inBlock = false;
                    i++;
                }
            }
        }
        if (!inBlock && buf.length > 0) {
            res.push(buf);
            buf = '';
        }
    }
    return res;
};
