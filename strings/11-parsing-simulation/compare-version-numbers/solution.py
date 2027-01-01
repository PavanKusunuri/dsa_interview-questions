from itertools import zip_longest

def compare_version(version1: str, version2: str) -> int:
    for a, b in zip_longest(version1.split("."), version2.split("."), fillvalue="0"):
        if int(a) != int(b):
            return 1 if int(a) > int(b) else -1
    return 0
