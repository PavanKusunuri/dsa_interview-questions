from collections import deque

def minimum_coins(prices):
    n = len(prices)
    best = [0] * (n + 2)
    queue = deque()
    for i in range(n, 0, -1):
        if 2 * i >= n:
            best[i] = prices[i - 1]
        else:
            while queue[0] > 2 * i + 1:
                queue.popleft()
            best[i] = prices[i - 1] + best[queue[0]]
        while queue and best[queue[-1]] >= best[i]:
            queue.pop()
        queue.append(i)
    return best[1]
