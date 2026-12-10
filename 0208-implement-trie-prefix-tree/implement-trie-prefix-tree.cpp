class Trie {
    struct Node {
        Node* ch[26]{};
        bool end = false;
    };
    Node* root;
public:
    Trie() {
        root = new Node();
    }

    void insert(string word) {
        Node* cur = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!cur->ch[idx]) cur->ch[idx] = new Node();
            cur = cur->ch[idx];
        }
        cur->end = true;
    }

    bool search(string word) {
        Node* cur = root;
        for (char c : word) {
            int idx = c - 'a';
            if (!cur->ch[idx]) return false;
            cur = cur->ch[idx];
        }
        return cur->end;
    }

    bool startsWith(string prefix) {
        Node* cur = root;
        for (char c : prefix) {
            int idx = c - 'a';
            if (!cur->ch[idx]) return false;
            cur = cur->ch[idx];
        }
        return true;
    }
};
