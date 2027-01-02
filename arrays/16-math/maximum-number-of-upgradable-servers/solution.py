def max_upgrades(count, upgrade, sell, money):
    return [min(c, (c * s + m) // (u + s)) for c, u, s, m in zip(count, upgrade, sell, money)]
