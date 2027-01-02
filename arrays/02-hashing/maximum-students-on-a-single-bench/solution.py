from collections import defaultdict

def max_students_on_bench(students):
    benches = defaultdict(set)
    for student, bench in students:
        benches[bench].add(student)
    return max(map(len, benches.values()), default=0)
