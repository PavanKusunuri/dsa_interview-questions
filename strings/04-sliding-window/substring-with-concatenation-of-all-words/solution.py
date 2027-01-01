from collections import Counter

def find_substring(s: str, words: list[str]) -> list[int]:
    size, total = len(words[0]), len(words)
    need, result = Counter(words), []
    for offset in range(size):
        seen, left, used = Counter(), offset, 0
        for right in range(offset, len(s) - size + 1, size):
            word = s[right:right + size]
            if word not in need:
                seen.clear()
                used, left = 0, right + size
                continue
            seen[word] += 1
            used += 1
            while seen[word] > need[word]:
                seen[s[left:left + size]] -= 1
                used -= 1
                left += size
            if used == total:
                result.append(left)
    return result
