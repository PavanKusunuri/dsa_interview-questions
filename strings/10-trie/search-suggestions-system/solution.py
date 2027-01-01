from bisect import bisect_left

def suggested_products(products: list[str], search_word: str) -> list[list[str]]:
    products = sorted(products)
    result, start = [], 0
    for i in range(1, len(search_word) + 1):
        prefix = search_word[:i]
        start = bisect_left(products, prefix, start)
        result.append([p for p in products[start:start + 3] if p.startswith(prefix)])
    return result
