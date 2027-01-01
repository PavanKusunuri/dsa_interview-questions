from collections import Counter

def find_common_response(responses: list[list[str]]) -> str:
    count = Counter()
    for day in responses:
        count.update(set(day))
    return min(count, key=lambda w: (-count[w], w))
