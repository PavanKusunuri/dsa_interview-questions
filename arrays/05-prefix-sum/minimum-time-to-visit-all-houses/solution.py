from itertools import accumulate

def min_total_time(forward, backward, queries):
    ahead = [0, *accumulate(forward)]
    behind = [0, *accumulate(backward)]
    total = at = 0
    for house in queries:
        total += min((ahead[house] - ahead[at]) % ahead[-1], (behind[at + 1] - behind[house + 1]) % behind[-1])
        at = house
    return total
