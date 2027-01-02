var escapeGhosts = function(ghosts, target) {
    const myDist = Math.abs(target[0]) + Math.abs(target[1]);
    for (const [gx, gy] of ghosts) {
        if (Math.abs(gx - target[0]) + Math.abs(gy - target[1]) <= myDist) {
            return false;
        }
    }
    return true;
};
