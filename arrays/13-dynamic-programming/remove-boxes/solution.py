from functools import lru_cache

def remove_boxes(boxes: list[int]) -> int:
    @lru_cache(None)
    def best(i, j, extra):
        if i > j:
            return 0
        while i < j and boxes[i + 1] == boxes[i]:
            i, extra = i + 1, extra + 1
        result = (extra + 1) ** 2 + best(i + 1, j, 0)
        for m in range(i + 1, j + 1):
            if boxes[m] == boxes[i]:
                result = max(result, best(i + 1, m - 1, 0) + best(m, j, extra + 1))
        return result

    return best(0, len(boxes) - 1, 0)
