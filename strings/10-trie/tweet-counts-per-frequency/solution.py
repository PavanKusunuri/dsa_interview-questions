from bisect import bisect_left, insort
from collections import defaultdict

class TweetCounts:
    def __init__(self):
        self.times = defaultdict(list)

    def record_tweet(self, name: str, time: int) -> None:
        insort(self.times[name], time)

    def get_tweet_counts_per_frequency(self, freq: str, name: str, start: int, end: int) -> list[int]:
        size = {"minute": 60, "hour": 3600, "day": 86400}[freq]
        times = self.times[name]
        return [bisect_left(times, min(t + size, end + 1)) - bisect_left(times, t)
                for t in range(start, end + 1, size)]
