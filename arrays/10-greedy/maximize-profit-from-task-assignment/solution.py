from collections import defaultdict

def max_profit(workers, tasks):
    by_skill = defaultdict(list)
    for skill, profit in tasks:
        by_skill[skill].append(profit)
    for profits in by_skill.values():
        profits.sort()
    total = sum(by_skill[w].pop() for w in workers if by_skill.get(w))
    return total + max((p[-1] for p in by_skill.values() if p), default=0)
