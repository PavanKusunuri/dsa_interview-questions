from collections import defaultdict

def before_and_after_puzzles(phrases: list[str]) -> list[str]:
    starting = defaultdict(list)
    for i, phrase in enumerate(phrases):
        starting[phrase.split()[0]].append(i)
    result = set()
    for i, phrase in enumerate(phrases):
        last = phrase.split()[-1]
        for j in starting.get(last, []):
            if i != j:
                result.add(phrase + phrases[j][len(last):])
    return sorted(result)
