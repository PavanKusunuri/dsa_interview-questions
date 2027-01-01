def reorder_log_files(logs: list[str]) -> list[str]:
    letters, digits = [], []
    for log in logs:
        (digits if log.split(" ", 1)[1][0].isdigit() else letters).append(log)
    letters.sort(key=lambda log: log.split(" ", 1)[::-1])
    return letters + digits
