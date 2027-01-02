from bisect import bisect_left, bisect_right
from collections import defaultdict, deque

class Router:
    def __init__(self, memoryLimit):
        self.limit = memoryLimit
        self.queue = deque()
        self.seen = set()
        self.times = defaultdict(list)
        self.head = defaultdict(int)

    def add_packet(self, source, destination, timestamp):
        packet = (source, destination, timestamp)
        if packet in self.seen:
            return False
        if len(self.queue) == self.limit:
            self.forward_packet()
        self.queue.append(packet)
        self.seen.add(packet)
        self.times[destination].append(timestamp)
        return True

    def forward_packet(self):
        if not self.queue:
            return []
        packet = self.queue.popleft()
        self.seen.remove(packet)
        self.head[packet[1]] += 1
        return list(packet)

    def get_count(self, destination, startTime, endTime):
        times, head = self.times[destination], self.head[destination]
        return bisect_right(times, endTime, head) - bisect_left(times, startTime, head)
