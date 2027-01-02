from collections import Counter
from math import comb

def count_k_subsequences_with_max_beauty(s: str, k: int) -> int:
    mod = 10**9 + 7
    freq = sorted(Counter(s).values(), reverse=True)
    if k > len(freq):
        return 0
    cut = freq[k - 1]
    above = [f for f in freq if f > cut]
    need = k - len(above)
    result = comb(freq.count(cut), need) * pow(cut, need, mod)
    for f in above:
        result = result * f % mod
    return result % mod
