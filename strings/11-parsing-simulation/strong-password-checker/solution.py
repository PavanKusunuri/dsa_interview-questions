def strong_password_checker(password: str) -> int:
    n = len(password)
    missing = 3 - (any(c.islower() for c in password)
                   + any(c.isupper() for c in password)
                   + any(c.isdigit() for c in password))
    runs, i = [], 0
    while i < n:
        j = i
        while j < n and password[j] == password[i]:
            j += 1
        if j - i >= 3:
            runs.append(j - i)
        i = j

    if n < 6:
        return max(missing, 6 - n)
    replacements = sum(length // 3 for length in runs)
    if n <= 20:
        return max(missing, replacements)

    delete = n - 20
    left = delete
    for remainder in (0, 1):
        for k, length in enumerate(runs):
            if left >= remainder + 1 and length >= 3 and length % 3 == remainder:
                runs[k] -= remainder + 1
                replacements -= 1
                left -= remainder + 1
    replacements -= min(replacements, left // 3)
    return delete + max(missing, replacements)
