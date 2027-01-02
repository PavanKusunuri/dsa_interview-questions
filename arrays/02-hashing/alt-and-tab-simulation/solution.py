def simulation_result(windows, queries):
    return list(dict.fromkeys(queries[::-1] + windows))
