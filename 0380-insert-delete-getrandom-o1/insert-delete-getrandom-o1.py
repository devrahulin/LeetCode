import random

class RandomizedSet:
    def __init__(self):
        self.nums = []
        self.pos = {}

    def insert(self, val: int) -> bool:
        if val in self.pos:
            return False
        self.pos[val] = len(self.nums)
        self.nums.append(val)
        return True

    def remove(self, val: int) -> bool:
        if val not in self.pos:
            return False
        i = self.pos.pop(val)
        last = self.nums.pop()
        if i < len(self.nums):
            self.nums[i] = last
            self.pos[last] = i
        return True

    def getRandom(self) -> int:
        return random.choice(self.nums)
