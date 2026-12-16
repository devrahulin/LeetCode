class RandomizedCollection {
    vector<int> vals;
    unordered_map<int, unordered_set<int>> idx;
public:
    RandomizedCollection() {}

    bool insert(int val) {
        bool notPresent = idx[val].empty();
        idx[val].insert(vals.size());
        vals.push_back(val);
        return notPresent;
    }

    bool remove(int val) {
        if (idx[val].empty()) return false;
        int i = *idx[val].begin();
        idx[val].erase(i);
        int last = vals.back();
        vals[i] = last;
        idx[last].insert(i);
        idx[last].erase(vals.size() - 1);
        vals.pop_back();
        return true;
    }

    int getRandom() {
        return vals[rand() % vals.size()];
    }
};
