class Solution {
public:
    int minSwap(vector<int>& nums1, vector<int>& nums2) {
        int n = nums1.size();
        int keep = 0, swapCost = 1;
        for (int i = 1; i < n; ++i) {
            int nKeep = n, nSwap = n;
            if (nums1[i] > nums1[i - 1] && nums2[i] > nums2[i - 1]) {
                nKeep = min(nKeep, keep);
                nSwap = min(nSwap, swapCost + 1);
            }
            if (nums1[i] > nums2[i - 1] && nums2[i] > nums1[i - 1]) {
                nKeep = min(nKeep, swapCost);
                nSwap = min(nSwap, keep + 1);
            }
            keep = nKeep;
            swapCost = nSwap;
        }
        return min(keep, swapCost);
    }
};
