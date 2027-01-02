def max_value(nums: list[int], k: int) -> int:
    def achievable(values):
        sets = [{0}] + [set() for _ in range(k)]
        result = []
        for x in values:
            for j in range(k, 0, -1):
                sets[j] |= {v | x for v in sets[j - 1]}
            result.append(frozenset(sets[k]))
        return result

    left = achievable(nums)
    right = achievable(nums[::-1])[::-1]
    return max(a ^ b for i in range(k - 1, len(nums) - k) for a in left[i] for b in right[i + 1])
