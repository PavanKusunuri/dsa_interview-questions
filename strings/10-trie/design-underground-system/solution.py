class UndergroundSystem:
    def __init__(self):
        self.active = {}
        self.routes = {}

    def check_in(self, rider: int, station: str, time: int) -> None:
        self.active[rider] = (station, time)

    def check_out(self, rider: int, station: str, time: int) -> None:
        start, begun = self.active.pop(rider)
        total, count = self.routes.get((start, station), (0, 0))
        self.routes[start, station] = (total + time - begun, count + 1)

    def get_average_time(self, start: str, end: str) -> float:
        total, count = self.routes[start, end]
        return total / count
