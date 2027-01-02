def seconds_between_times(start_time: str, end_time: str) -> int:
    def seconds(time: str) -> int:
        hours, minutes, secs = map(int, time.split(":"))
        return hours * 3600 + minutes * 60 + secs

    return seconds(end_time) - seconds(start_time)
