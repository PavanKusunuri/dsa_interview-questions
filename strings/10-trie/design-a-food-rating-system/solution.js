class FoodRatings {
  constructor(foods, cuisines, ratings) {
    this.rating = new Map();
    this.cuisine = new Map();
    this.byCuisine = new Map();
    foods.forEach((food, i) => {
      this.rating.set(food, ratings[i]);
      this.cuisine.set(food, cuisines[i]);
      if (!this.byCuisine.has(cuisines[i])) this.byCuisine.set(cuisines[i], []);
      this.byCuisine.get(cuisines[i]).push(food);
    });
  }

  changeRating(food, newRating) {
    this.rating.set(food, newRating);
  }

  highestRated(cuisine) {
    return this.byCuisine.get(cuisine).reduce((best, food) => {
      const diff = this.rating.get(food) - this.rating.get(best);
      return diff > 0 || (diff === 0 && food < best) ? food : best;
    });
  }
}

module.exports = { FoodRatings };
