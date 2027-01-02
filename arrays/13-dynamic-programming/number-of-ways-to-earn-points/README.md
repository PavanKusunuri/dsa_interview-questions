# Number of Ways to Earn Points

**Difficulty:** Hard · **Source:** [LeetCode 2585](https://leetcode.com/problems/number-of-ways-to-earn-points/)

## Problem

Ways to score exactly the target with limited questions of each type.

## Example

```text
input:  6, [[6, 1], [3, 2], [2, 3]]
output: 7
```

## Approach

**Bounded knapsack**: for each type choose how many to solve, going from high totals down.

## Complexity

- Time: O(n * target * count)
- Space: O(target)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
