def last_visited_integers(nums: list[int]) -> list[int]:
    seen, result, run = [], [], 0
    for x in nums:
        if x == -1:
            run += 1
            result.append(seen[-run] if run <= len(seen) else -1)
        else:
            run = 0
            seen.append(x)
    return result
