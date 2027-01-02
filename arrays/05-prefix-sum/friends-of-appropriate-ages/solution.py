from itertools import accumulate

def num_friend_requests(ages: list[int]) -> int:
    count = [0] * 121
    for age in ages:
        count[age] += 1
    prefix = [0, *accumulate(count)]
    total = 0
    for x in range(15, 121):
        low = x // 2 + 8
        total += count[x] * (prefix[x + 1] - prefix[low] - 1)
    return total
