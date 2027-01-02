from collections import Counter

def count_sub_multisets(nums: list[int], l: int, r: int) -> int:
    MOD = 10**9 + 7
    count = Counter(nums)
    zeros = count.pop(0, 0)
    top = min(sum(nums), r)
    ways = [1] + [0] * top
    for value, c in count.items():
        for s in range(value, top + 1):
            ways[s] = (ways[s] + ways[s - value]) % MOD
        over = (c + 1) * value
        for s in range(top, over - 1, -1):
            ways[s] = (ways[s] - ways[s - over]) % MOD
    return sum(ways[l:]) * (zeros + 1) % MOD
