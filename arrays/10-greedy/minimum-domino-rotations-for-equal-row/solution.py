from math import inf

def min_domino_rotations(tops: list[int], bottoms: list[int]) -> int:
    best = inf
    for target in (tops[0], bottoms[0]):
        if all(target in pair for pair in zip(tops, bottoms)):
            best = min(best, len(tops) - tops.count(target), len(tops) - bottoms.count(target))
    return best if best < inf else -1
