from functools import cache

def concatenated_divisibility(nums: list[int], k: int) -> list[int]:
    values = sorted(nums)
    scale = [10 ** len(str(x)) % k for x in values]
    full = (1 << len(values)) - 1
    chosen = []

    @cache
    def finish(mask, remainder):
        if mask == full:
            return remainder == 0
        for i, x in enumerate(values):
            if not mask >> i & 1:
                chosen.append(x)
                if finish(mask | 1 << i, (remainder * scale[i] + x) % k):
                    return True
                chosen.pop()
        return False

    return chosen if finish(0, 0) else []
