class LogSystem:
    SIZE = {"Year": 4, "Month": 7, "Day": 10, "Hour": 13, "Minute": 16, "Second": 19}

    def __init__(self):
        self.logs: list[tuple] = []

    def put(self, log_id: int, timestamp: str) -> None:
        self.logs.append((log_id, timestamp))

    def retrieve(self, start: str, end: str, granularity: str) -> list[int]:
        size = self.SIZE[granularity]
        return [i for i, t in self.logs if start[:size] <= t[:size] <= end[:size]]
