from collections import Counter

def subdomain_visits(cpdomains: list[str]) -> list[str]:
    total = Counter()
    for entry in cpdomains:
        count, domain = entry.split()
        parts = domain.split(".")
        for i in range(len(parts)):
            total[".".join(parts[i:])] += int(count)
    return [f"{n} {d}" for d, n in total.items()]
