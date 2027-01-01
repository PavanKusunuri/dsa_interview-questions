from collections import defaultdict

def num_matching_subseq(s: str, words: list[str]) -> int:
    waiting = defaultdict(list)
    for word in words:
        chars = iter(word)
        waiting[next(chars)].append(chars)
    done = 0
    for c in s:
        for chars in waiting.pop(c, []):
            following = next(chars, None)
            if following is None:
                done += 1
            else:
                waiting[following].append(chars)
    return done
