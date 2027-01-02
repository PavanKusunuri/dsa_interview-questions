from functools import lru_cache

def max_happy_groups(batch_size: int, groups: list[int]) -> int:
    counts = [0] * batch_size
    for g in groups:
        counts[g % batch_size] += 1
    happy = counts[0]
    for r in range(1, (batch_size + 1) // 2):  # complementary pairs first
        pairs = min(counts[r], counts[batch_size - r])
        happy += pairs
        counts[r] -= pairs
        counts[batch_size - r] -= pairs

    @lru_cache(None)
    def best(state, used):
        result = 0
        for r in range(1, batch_size):
            if state[r]:
                rest = state[:r] + (state[r] - 1,) + state[r + 1:]
                result = max(result, (used == 0) + best(rest, (used + r) % batch_size))
        return result

    return happy + best((0, *counts[1:]), 0)
