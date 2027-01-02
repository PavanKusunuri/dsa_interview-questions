def bag_of_tokens_score(tokens: list[int], power: int) -> int:
    s = sorted(tokens)
    low, high = 0, len(s) - 1
    score = best = 0
    while low <= high:
        if power >= s[low]:
            power -= s[low]
            low += 1
            score += 1
            best = max(best, score)
        elif score:
            power += s[high]
            high -= 1
            score -= 1
        else:
            break
    return best
