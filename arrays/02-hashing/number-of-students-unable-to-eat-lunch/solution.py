from collections import Counter

def count_students(students: list[int], sandwiches: list[int]) -> int:
    wants = Counter(students)
    for s in sandwiches:
        if not wants[s]:
            break
        wants[s] -= 1
    return sum(wants.values())
