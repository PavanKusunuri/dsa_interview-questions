from collections import Counter, defaultdict

def beautiful_subsets(nums: list[int], k: int) -> int:
    chains = defaultdict(Counter)
    for x in nums:
        chains[x % k][x] += 1
    result = 1
    for chain in chains.values():
        without, with_last, previous = 1, 0, None
        for value in sorted(chain):
            ways = 2 ** chain[value] - 1
            total = without + with_last
            allowed = without if previous == value - k else total
            without, with_last, previous = total, allowed * ways, value
        result *= without + with_last
    return result - 1
