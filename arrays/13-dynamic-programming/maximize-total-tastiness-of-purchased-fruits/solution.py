def max_tastiness(price, tastiness, max_amount, max_coupons):
    best = [[0] * (max_coupons + 1) for _ in range(max_amount + 1)]
    for cost, taste in zip(price, tastiness):
        for money in range(max_amount, cost // 2 - 1, -1):
            for coupons in range(max_coupons, -1, -1):
                if money >= cost:
                    best[money][coupons] = max(best[money][coupons], best[money - cost][coupons] + taste)
                if coupons:
                    best[money][coupons] = max(best[money][coupons], best[money - cost // 2][coupons - 1] + taste)
    return best[max_amount][max_coupons]
