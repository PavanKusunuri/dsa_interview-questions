def equal_substring(s: str, t: str, max_cost: int) -> int:
    left = cost = 0
    for right in range(len(s)):
        cost += abs(ord(s[right]) - ord(t[right]))
        if cost > max_cost:
            cost -= abs(ord(s[left]) - ord(t[left]))
            left += 1
    return len(s) - left
