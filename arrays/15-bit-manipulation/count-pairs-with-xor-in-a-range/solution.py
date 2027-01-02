from collections import Counter

def count_pairs(nums: list[int], low: int, high: int) -> int:
    def below(limit):  # ordered pairs, including i == j, with XOR < limit
        count, total = Counter(nums), 0
        while limit:
            if limit & 1:
                total += sum(c * count[(limit - 1) ^ x] for x, c in list(count.items()))
            halved = Counter()
            for x, c in count.items():
                halved[x >> 1] += c
            count, limit = halved, limit >> 1
        return total

    return (below(high + 1) - below(low)) // 2
