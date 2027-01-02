from bisect import bisect_left, bisect_right

class ExamTracker:
    def __init__(self):
        self.times = []
        self.totals = [0]

    def record(self, time, score):
        self.times.append(time)
        self.totals.append(self.totals[-1] + score)

    def total_score(self, startTime, endTime):
        low = bisect_left(self.times, startTime)
        high = bisect_right(self.times, endTime)
        return self.totals[high] - self.totals[low]
