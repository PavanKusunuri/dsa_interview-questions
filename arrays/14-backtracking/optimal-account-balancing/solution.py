from collections import Counter

def min_transfers(transactions):
    balance = Counter()
    for a, b, amount in transactions:
        balance[a] -= amount
        balance[b] += amount
    debts = [v for v in balance.values() if v]
    size = 1 << len(debts)
    total = [0] * size
    groups = [0] * size
    for mask in range(1, size):
        low = (mask & -mask).bit_length() - 1
        total[mask] = total[mask & (mask - 1)] + debts[low]
        best = max(groups[mask & ~(1 << i)] for i in range(len(debts)) if mask >> i & 1)
        groups[mask] = best + (total[mask] == 0)
    return len(debts) - groups[-1]
