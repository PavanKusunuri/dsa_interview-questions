def max_profit(n: int, present: list[int], future: list[int], hierarchy: list[list[int]], budget: int) -> int:
    reports = [[] for _ in range(n)]
    for boss, employee in hierarchy:
        reports[boss - 1].append(employee - 1)

    def merge(a, b):
        return [max(a[i] + b[total - i] for i in range(total + 1)) for total in range(budget + 1)]

    def solve(node):
        skipped = [0] * (budget + 1)
        bought = [0] * (budget + 1)
        for child in reports[node]:
            without, with_boss = solve(child)
            skipped = merge(skipped, without)
            bought = merge(bought, with_boss)
        result = []
        for price in (present[node], present[node] // 2):
            gain = future[node] - price
            result.append([
                max(skipped[b], bought[b - price] + gain) if b >= price else skipped[b]
                for b in range(budget + 1)
            ])
        return result

    return solve(0)[0][budget]
