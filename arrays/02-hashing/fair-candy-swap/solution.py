def fair_candy_swap(alice_sizes: list[int], bob_sizes: list[int]) -> list[int]:
    half = (sum(bob_sizes) - sum(alice_sizes)) // 2
    bob = set(bob_sizes)
    return next([a, a + half] for a in alice_sizes if a + half in bob)
