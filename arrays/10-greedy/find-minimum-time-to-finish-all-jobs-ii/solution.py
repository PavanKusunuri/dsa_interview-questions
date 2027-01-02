def minimum_time(jobs, workers):
    return max((job + speed - 1) // speed for job, speed in zip(sorted(jobs), sorted(workers)))
