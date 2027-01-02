def minimum_health(damage, armor):
    return sum(damage) - min(max(damage), armor) + 1
