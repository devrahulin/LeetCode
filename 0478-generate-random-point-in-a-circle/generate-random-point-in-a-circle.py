import math
import random

class Solution:
    def __init__(self, radius: float, x_center: float, y_center: float):
        self.r = radius
        self.x = x_center
        self.y = y_center

    def randPoint(self) -> list[float]:
        rad = self.r * math.sqrt(random.random())
        theta = random.random() * 2.0 * math.pi
        return [self.x + rad * math.cos(theta), self.y + rad * math.sin(theta)]
