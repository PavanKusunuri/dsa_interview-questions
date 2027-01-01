from collections import defaultdict

def find_all_recipes(recipes: list[str], ingredients: list[list[str]],
                     supplies: list[str]) -> list[str]:
    users, missing = defaultdict(list), {}
    for recipe, needs in zip(recipes, ingredients):
        missing[recipe] = len(needs)
        for item in needs:
            users[item].append(recipe)
    queue, made = list(supplies), []
    for item in queue:
        for recipe in users[item]:
            missing[recipe] -= 1
            if not missing[recipe]:
                made.append(recipe)
                queue.append(recipe)
    return made
