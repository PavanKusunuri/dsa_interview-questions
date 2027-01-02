from heapq import heappush, heappop, heapify

class EventManager:
    def __init__(self, events):
        self.priority = dict(events)
        self.heap = [(-p, e) for e, p in events]
        heapify(self.heap)

    def update_priority(self, eventId, newPriority):
        self.priority[eventId] = newPriority
        heappush(self.heap, (-newPriority, eventId))

    def poll_highest(self):
        while self.heap:
            p, e = heappop(self.heap)
            if self.priority.get(e) == -p:
                del self.priority[e]
                return e
        return -1
