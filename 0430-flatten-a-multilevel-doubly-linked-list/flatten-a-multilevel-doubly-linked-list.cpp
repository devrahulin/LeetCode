class Solution {
public:
    Node* flatten(Node* head) {
        for (Node* cur = head; cur != nullptr; cur = cur->next) {
            if (cur->child) {
                Node* nxt = cur->next;
                Node* tail = cur->child;
                while (tail->next) tail = tail->next;
                cur->next = cur->child;
                cur->child->prev = cur;
                cur->child = nullptr;
                tail->next = nxt;
                if (nxt) nxt->prev = tail;
            }
        }
        return head;
    }
};
