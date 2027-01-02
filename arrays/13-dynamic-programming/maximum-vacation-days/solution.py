from math import inf

def max_vacation_days(flights, days):
    n = len(flights)
    best = [0] + [-inf] * (n - 1)
    for week in range(len(days[0])):
        best = [days[city][week] + max(best[u] for u in range(n) if u == city or flights[u][city])
                for city in range(n)]
    return max(best)
