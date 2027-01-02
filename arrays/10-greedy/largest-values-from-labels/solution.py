from collections import Counter

def largest_vals_from_labels(values: list[int], labels: list[int], num_wanted: int, use_limit: int) -> int:
    used = Counter()
    total = 0
    for value, label in sorted(zip(values, labels), reverse=True):
        if num_wanted and used[label] < use_limit:
            used[label] += 1
            num_wanted -= 1
            total += value
    return total
