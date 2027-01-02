from collections import Counter

def num_rabbits(answers: list[int]) -> int:
    return sum((count + k) // (k + 1) * (k + 1) for k, count in Counter(answers).items())
