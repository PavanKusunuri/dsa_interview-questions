# Can You Eat Your Favorite Candy on Your Favorite Day?

**Difficulty:** Medium · **Source:** [LeetCode 1744](https://leetcode.com/problems/can-you-eat-your-favorite-candy-on-your-favorite-day/)

## Problem

Can a candy of a given type be eaten on a given day within a daily cap?

## Example

```text
input:  [7, 4, 5, 3, 8], [[0, 2, 2], [4, 2, 4], [2, 13, 1000000000]]
output: [true, false, true]
```

## Approach

With prefix sums, type `t` is reachable on day `d` if the **range of candies eaten by then** overlaps it.

## Complexity

- Time: O(n + q)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
