from functools import lru_cache

def get_length_of_optimal_compression(s: str, k: int) -> int:
    @lru_cache(maxsize=None)
    def best(i: int, left: int) -> int:
        if len(s) - i <= left:
            return 0
        result = best(i + 1, left - 1) if left else float("inf")
        same = other = 0
        for j in range(i, len(s)):
            if s[j] == s[i]:
                same += 1
            else:
                other += 1
            if other > left:
                break
            length = 1 + (len(str(same)) if same > 1 else 0)
            result = min(result, length + best(j + 1, left - other))
        return result

    return best(0, k)
