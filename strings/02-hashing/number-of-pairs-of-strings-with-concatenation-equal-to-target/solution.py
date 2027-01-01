from collections import Counter

def num_of_pairs(nums: list[str], target: str) -> int:
    count = Counter(nums)
    total = 0
    for k in range(1, len(target)):
        head, tail = target[:k], target[k:]
        total += count[head] * (count[tail] - (head == tail))
    return total
