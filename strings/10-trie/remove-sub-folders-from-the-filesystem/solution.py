def remove_subfolders(folder: list[str]) -> list[str]:
    result: list[str] = []
    for path in sorted(folder, key=lambda p: p.split("/")):
        if not result or not path.startswith(result[-1] + "/"):
            result.append(path)
    return result
