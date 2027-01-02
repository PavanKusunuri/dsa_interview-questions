from bisect import bisect_right

class MyCalendar:
    def __init__(self):
        self.events = []

    def book(self, start_time, end_time):
        i = bisect_right(self.events, (start_time, end_time))
        if (i and self.events[i - 1][1] > start_time) or (i < len(self.events) and self.events[i][0] < end_time):
            return False
        self.events.insert(i, (start_time, end_time))
        return True
