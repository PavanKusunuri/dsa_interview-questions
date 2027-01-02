from collections import Counter

def find_original_array(changed: list[int]) -> list[int]:
    count = Counter(changed)
    result = []
    for x in sorted(changed):
        if not count[x]:
            continue
        count[x] -= 1
        if not count[2 * x]:
            return []
        count[2 * x] -= 1
        result.append(x)
    return result
