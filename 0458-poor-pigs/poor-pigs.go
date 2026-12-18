func poorPigs(buckets int, minutesToDie int, minutesToTest int) int {
    states := minutesToTest/minutesToDie + 1
    pigs := 0
    total := 1
    for total < buckets {
        total *= states
        pigs++
    }
    return pigs
}
