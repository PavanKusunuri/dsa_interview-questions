def filter_restaurants(restaurants: list[list[int]], vegan_friendly: int, max_price: int, max_distance: int) -> list[int]:
    keep = [(rating, i) for i, rating, vegan, price, distance in restaurants
            if vegan >= vegan_friendly and price <= max_price and distance <= max_distance]
    return [i for _, i in sorted(keep, reverse=True)]
