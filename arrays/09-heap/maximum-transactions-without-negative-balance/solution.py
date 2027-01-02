from heapq import heappush, heappop

def max_transactions(transactions):
    taken = []
    balance = skipped = 0
    for t in transactions:
        balance += t
        heappush(taken, t)
        if balance < 0:
            balance -= heappop(taken)
            skipped += 1
    return len(transactions) - skipped
