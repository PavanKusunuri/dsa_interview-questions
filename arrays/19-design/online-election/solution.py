from bisect import bisect_right
from collections import Counter

class TopVotedCandidate:
    def __init__(self, persons, times):
        self.times = times
        self.leaders = []
        votes, leader = Counter(), persons[0]
        for person in persons:
            votes[person] += 1
            if votes[person] >= votes[leader]:
                leader = person
            self.leaders.append(leader)

    def q(self, t):
        return self.leaders[bisect_right(self.times, t) - 1]
