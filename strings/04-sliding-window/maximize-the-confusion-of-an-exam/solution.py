def max_consecutive_answers(answer_key: str, k: int) -> int:
    count = {"T": 0, "F": 0}
    left = 0
    for c in answer_key:
        count[c] += 1
        if min(count.values()) > k:
            count[answer_key[left]] -= 1
            left += 1
    return len(answer_key) - left
