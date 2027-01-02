from collections import Counter, defaultdict
from itertools import combinations

def most_visited_pattern(username: list[str], timestamp: list[int], website: list[str]) -> list[str]:
    visits = defaultdict(list)
    for _, user, site in sorted(zip(timestamp, username, website)):
        visits[user].append(site)
    count = Counter()
    for sites in visits.values():
        count.update(set(combinations(sites, 3)))
    return list(min(count, key=lambda p: (-count[p], p)))
