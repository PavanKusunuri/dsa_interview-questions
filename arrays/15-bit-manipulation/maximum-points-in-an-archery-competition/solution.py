def maximum_bob_points(num_arrows: int, alice_arrows: list[int]) -> list[int]:
    best_score, best = -1, []
    for mask in range(1 << 12):
        bob = [alice_arrows[k] + 1 if mask >> k & 1 else 0 for k in range(12)]
        used = sum(bob)
        score = sum(k for k in range(12) if mask >> k & 1)
        if used <= num_arrows and score > best_score:
            bob[0] += num_arrows - used
            best_score, best = score, bob
    return best
