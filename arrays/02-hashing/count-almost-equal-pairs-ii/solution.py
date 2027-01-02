from collections import Counter
from itertools import combinations

def count_pairs(nums: list[int]) -> int:
    swaps = list(combinations(range(7), 2))

    def neighbours(words):
        grown = set(words)
        for word in words:
            digits = list(word)
            for i, j in swaps:
                digits[i], digits[j] = digits[j], digits[i]
                grown.add("".join(digits))
                digits[i], digits[j] = digits[j], digits[i]
        return grown

    seen = Counter()
    total = 0
    for x in nums:
        word = f"{x:07d}"
        total += sum(seen[v] for v in neighbours(neighbours({word})))
        seen[word] += 1
    return total
