function filterRestaurants(restaurants, veganFriendly, maxPrice, maxDistance) {
  return restaurants
    .filter(([, , vegan, price, distance]) => vegan >= veganFriendly && price <= maxPrice && distance <= maxDistance)
    .sort((a, b) => b[1] - a[1] || b[0] - a[0])
    .map(([id]) => id);
}

module.exports = { filterRestaurants };
