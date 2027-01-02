from math import inf

def min_cost_k_colors(costs):
    first = second = 0
    best_colour = -1
    for row in costs:
        totals = [cost + (second if colour == best_colour else first) for colour, cost in enumerate(row)]
        best_colour = min(range(len(totals)), key=totals.__getitem__)
        first = totals[best_colour]
        second = min((t for c, t in enumerate(totals) if c != best_colour), default=inf)
    return first
