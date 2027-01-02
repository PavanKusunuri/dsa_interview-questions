from collections import deque
from math import inf

def make_array_positive(nums):
    changes = 0
    recent = deque([0])
    highest = -inf
    for x in nums:
        recent.append(recent[-1] + x)
        if len(recent) == 4:
            highest = max(highest, recent.popleft())
        if recent[-1] <= highest:
            changes += 1
            recent = deque([0])
            highest = -inf
    return changes
