class KthLargest {
    int k_;
    priority_queue<int, vector<int>, greater<int>> minHeap_;
public:
    KthLargest(int k, vector<int>& nums) : k_(k) {
        for (int x : nums) {
            add(x);
        }
    }

    int add(int val) {
        if ((int)minHeap_.size() < k_) {
            minHeap_.push(val);
        } else if (val > minHeap_.top()) {
            minHeap_.pop();
            minHeap_.push(val);
        }
        return minHeap_.top();
    }
};
