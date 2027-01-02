from collections import Counter

def query_results(limit: int, queries: list[list[int]]) -> list[int]:
    ball, count = {}, Counter()
    result = []
    for x, color in queries:
        if x in ball:
            count[ball[x]] -= 1
            if not count[ball[x]]:
                del count[ball[x]]
        ball[x] = color
        count[color] += 1
        result.append(len(count))
    return result
