from collections import Counter

def count_subarrays(nums: list[int], k: int, m: int) -> int:
    wide, narrow, strong = Counter(), Counter(), Counter()
    a = b = c = 0
    enough = total = 0
    for right, x in enumerate(nums):
        wide[x] += 1
        narrow[x] += 1
        strong[x] += 1
        if strong[x] == m:
            enough += 1
        while len(wide) > k:
            y = nums[a]
            wide[y] -= 1
            if not wide[y]:
                del wide[y]
            a += 1
        while len(narrow) >= k:
            y = nums[b]
            narrow[y] -= 1
            if not narrow[y]:
                del narrow[y]
            b += 1
        while enough >= k:
            y = nums[c]
            if strong[y] == m:
                enough -= 1
            strong[y] -= 1
            c += 1
        limit = min(b, c)
        if len(wide) == k:
            total += max(0, limit - a)
    return total
