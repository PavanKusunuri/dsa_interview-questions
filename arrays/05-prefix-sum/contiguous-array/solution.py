def find_max_length(nums: list[int]) -> int:
    first = {0: -1}
    balance = best = 0
    for i, x in enumerate(nums):
        balance += 1 if x else -1
        best = max(best, i - first.setdefault(balance, i))
    return best
