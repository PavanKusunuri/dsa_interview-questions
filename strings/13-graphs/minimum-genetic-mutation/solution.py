def min_mutation(start_gene: str, end_gene: str, bank: list[str]) -> int:
    unused = set(bank)
    level, steps = [start_gene], 0
    while level:
        following = []
        for gene in level:
            if gene == end_gene:
                return steps
            for i in range(len(gene)):
                for c in "ACGT":
                    candidate = gene[:i] + c + gene[i + 1:]
                    if candidate in unused:
                        unused.remove(candidate)
                        following.append(candidate)
        level, steps = following, steps + 1
    return -1
