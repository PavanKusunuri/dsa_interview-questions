def find_smallest_region(regions: list[list[str]], region1: str, region2: str) -> str:
    parent = {child: group[0] for group in regions for child in group[1:]}
    chain = {region1}
    while region1 in parent:
        region1 = parent[region1]
        chain.add(region1)
    while region2 not in chain:
        region2 = parent[region2]
    return region2
