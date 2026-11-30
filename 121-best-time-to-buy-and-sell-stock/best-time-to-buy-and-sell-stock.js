var maxProfit = function(prices) {
    let minPrice = Infinity;
    let maxProf = 0;
    for (const p of prices) {
        if (p < minPrice) minPrice = p;
        else if (p - minPrice > maxProf) maxProf = p - minPrice;
    }
    return maxProf;
};
