def maximum_invitations(grid):
    partner = {}

    def augment(boy, visited):
        for girl, allowed in enumerate(grid[boy]):
            if allowed and girl not in visited:
                visited.add(girl)
                if girl not in partner or augment(partner[girl], visited):
                    partner[girl] = boy
                    return True
        return False

    return sum(augment(boy, set()) for boy in range(len(grid)))
