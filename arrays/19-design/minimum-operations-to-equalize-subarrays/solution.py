from itertools import accumulate

def min_operations(nums: list[int], k: int, queries: list[list[int]]) -> list[int]:
    parts = [x // k for x in nums]
    values = sorted(set(parts))
    rank = {v: i for i, v in enumerate(values)}
    order = [rank[v] for v in parts]
    levels = []
    for bit in range(max(1, (len(values) - 1).bit_length()) - 1, -1, -1):
        zeros, sums = [0], [0]
        for r in order:
            low = not r >> bit & 1
            zeros.append(zeros[-1] + low)
            sums.append(sums[-1] + (values[r] if low else 0))
        levels.append((bit, zeros, sums))
        order = [r for r in order if not r >> bit & 1] + [r for r in order if r >> bit & 1]
    total = [0, *accumulate(parts)]
    breaks = [0, *accumulate(int(nums[i] % k != nums[i - 1] % k) for i in range(1, len(nums)))]
    result = []
    for left, right in queries:
        if breaks[right] != breaks[left]:
            result.append(-1)
            continue
        lo, hi = left, right + 1
        want = (hi - lo) // 2
        below = below_sum = found = 0
        for bit, zeros, sums in levels:
            zl, zr = zeros[lo], zeros[hi]
            if want < zr - zl:
                lo, hi = zl, zr
            else:
                want -= zr - zl
                below += zr - zl
                below_sum += sums[hi] - sums[lo]
                found |= 1 << bit
                lo, hi = zeros[-1] + lo - zl, zeros[-1] + hi - zr
        median = values[found]
        above = right - left + 1 - below
        above_sum = total[right + 1] - total[left] - below_sum
        result.append(median * below - below_sum + above_sum - median * above)
    return result
