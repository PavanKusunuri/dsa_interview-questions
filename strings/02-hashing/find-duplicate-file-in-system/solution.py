from collections import defaultdict

def find_duplicate(paths: list[str]) -> list[list[str]]:
    by_content = defaultdict(list)
    for entry in paths:
        directory, *files = entry.split()
        for item in files:
            name, content = item[:-1].split("(", 1)
            by_content[content].append(f"{directory}/{name}")
    return [group for group in by_content.values() if len(group) > 1]
