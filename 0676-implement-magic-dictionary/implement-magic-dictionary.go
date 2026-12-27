type MagicDictionary struct {
    byLen map[int][]string
}

func Constructor() MagicDictionary {
    return MagicDictionary{byLen: make(map[int][]string)}
}

func (this *MagicDictionary) BuildDict(dictionary []string) {
    for _, w := range dictionary {
        this.byLen[len(w)] = append(this.byLen[len(w)], w)
    }
}

func (this *MagicDictionary) Search(searchWord string) bool {
    words := this.byLen[len(searchWord)]
    for _, w := range words {
        diff := 0
        for i := 0; i < len(w); i++ {
            if w[i] != searchWord[i] {
                diff++
                if diff > 1 {
                    break
                }
            }
        }
        if diff == 1 {
            return true
        }
    }
    return false
}
