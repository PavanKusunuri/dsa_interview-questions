def number_of_unique_good_subsequences(binary: str) -> int:
    mod = 10**9 + 7
    ends0 = ends1 = 0
    for c in binary:
        if c == "1":
            ends1 = (ends0 + ends1 + 1) % mod
        else:
            ends0 = (ends0 + ends1) % mod
    return (ends0 + ends1 + ("0" in binary)) % mod
