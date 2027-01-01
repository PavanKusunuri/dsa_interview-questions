import heapq

class FoodRatings:
    def __init__(self, foods: list[str], cuisines: list[str], ratings: list[int]):
        self.rating = dict(zip(foods, ratings))
        self.cuisine = dict(zip(foods, cuisines))
        self.heaps: dict[str, list] = {}
        for food, kind, score in zip(foods, cuisines, ratings):
            heapq.heappush(self.heaps.setdefault(kind, []), (-score, food))

    def change_rating(self, food: str, new_rating: int) -> None:
        self.rating[food] = new_rating
        heapq.heappush(self.heaps[self.cuisine[food]], (-new_rating, food))

    def highest_rated(self, cuisine: str) -> str:
        heap = self.heaps[cuisine]
        while -heap[0][0] != self.rating[heap[0][1]]:
            heapq.heappop(heap)
        return heap[0][1]
