from functools import lru_cache

def score_of_students(s: str, answers: list[int]) -> int:
    @lru_cache(maxsize=None)
    def values(i: int, j: int) -> frozenset:
        if i == j:
            return frozenset((int(s[i]),))
        result = set()
        for k in range(i + 1, j, 2):
            for a in values(i, k - 1):
                for b in values(k + 1, j):
                    v = a + b if s[k] == "+" else a * b
                    if v <= 1000:
                        result.add(v)
        return frozenset(result)

    correct = 0
    for term in s.split("+"):
        product = 1
        for factor in term.split("*"):
            product *= int(factor)
        correct += product
    possible = values(0, len(s) - 1)
    return sum(5 if a == correct else 2 if a in possible else 0 for a in answers)
