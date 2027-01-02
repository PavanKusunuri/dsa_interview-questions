from bisect import bisect_left, insort
from collections import defaultdict

class MovieRentingSystem:
    def __init__(self, n, entries):
        self.price = {}
        self.free = defaultdict(list)
        self.rented = []
        for shop, movie, price in entries:
            self.price[shop, movie] = price
            self.free[movie].append((price, shop))
        for copies in self.free.values():
            copies.sort()

    def search(self, movie):
        return [shop for _, shop in self.free.get(movie, [])[:5]]

    def rent(self, shop, movie):
        price = self.price[shop, movie]
        copies = self.free[movie]
        del copies[bisect_left(copies, (price, shop))]
        insort(self.rented, (price, shop, movie))

    def drop(self, shop, movie):
        price = self.price[shop, movie]
        del self.rented[bisect_left(self.rented, (price, shop, movie))]
        insort(self.free[movie], (price, shop))

    def report(self):
        return [[shop, movie] for _, shop, movie in self.rented[:5]]
