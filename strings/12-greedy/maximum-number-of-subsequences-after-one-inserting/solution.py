def number_of_lct_subsequences(s: str) -> int:
    total_t = s.count("T")
    l = lc = lct = ct = c_after = 0
    best_gap = 0
    seen_t = 0
    for ch in s:
        best_gap = max(best_gap, l * (total_t - seen_t))
        if ch == "L":
            l += 1
        elif ch == "C":
            lc += l
            c_after += 1
        elif ch == "T":
            lct += lc
            ct += c_after
            seen_t += 1
    best_gap = max(best_gap, l * (total_t - seen_t))
    return lct + max(ct, lc, best_gap)
