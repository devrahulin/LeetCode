type WordDictionary struct {
    ch  [26]*WordDictionary
    end bool
}

func Constructor() WordDictionary {
    return WordDictionary{}
}

func (this *WordDictionary) AddWord(word string) {
    cur := this
    for i := 0; i < len(word); i++ {
        idx := word[i] - 'a'
        if cur.ch[idx] == nil {
            cur.ch[idx] = &WordDictionary{}
        }
        cur = cur.ch[idx]
    }
    cur.end = true
}

func (this *WordDictionary) Search(word string) bool {
    var dfs func(int, *WordDictionary) bool
    dfs = func(i int, node *WordDictionary) bool {
        if node == nil {
            return false
        }
        if i == len(word) {
            return node.end
        }
        if word[i] == '.' {
            for j := 0; j < 26; j++ {
                if node.ch[j] != nil && dfs(i+1, node.ch[j]) {
                    return true
                }
            }
            return false
        }
        return dfs(i+1, node.ch[word[i]-'a'])
    }
    return dfs(0, this)
}
