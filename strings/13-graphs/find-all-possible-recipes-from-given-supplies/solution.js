function findAllRecipes(recipes, ingredients, supplies) {
  const users = new Map();
  const missing = new Map();
  recipes.forEach((recipe, i) => {
    missing.set(recipe, ingredients[i].length);
    for (const item of ingredients[i]) {
      if (!users.has(item)) users.set(item, []);
      users.get(item).push(recipe);
    }
  });
  const queue = [...supplies];
  const made = [];
  for (let head = 0; head < queue.length; head++) {
    for (const recipe of users.get(queue[head]) ?? []) {
      missing.set(recipe, missing.get(recipe) - 1);
      if (!missing.get(recipe)) {
        made.push(recipe);
        queue.push(recipe);
      }
    }
  }
  return made;
}

module.exports = { findAllRecipes };
