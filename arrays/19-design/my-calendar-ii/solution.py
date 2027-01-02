class MyCalendarTwo:
    def __init__(self):
        self.once, self.twice = [], []

    def book(self, start_time, end_time):
        if any(start_time < e and s < end_time for s, e in self.twice):
            return False
        self.twice += [(max(s, start_time), min(e, end_time))
                       for s, e in self.once if start_time < e and s < end_time]
        self.once.append((start_time, end_time))
        return True
