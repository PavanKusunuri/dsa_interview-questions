from collections import Counter

def custom_sort_string(order: str, s: str) -> str:
    count = Counter(s)
    head = "".join(c * count.pop(c, 0) for c in order)
    return head + "".join(c for c in s if c in count)
