# Count All Possible Routes

**Difficulty:** Hard · **Source:** [LeetCode 1575](https://leetcode.com/problems/count-all-possible-routes/)

## Problem

Count routes from start to finish that stay within the fuel, revisits allowed.

## Example

```text
input:  [2, 3, 6, 8, 4], 1, 3, 5
output: 4
```

## Approach

DP on **remaining fuel**: routes from a city = arriving counts, summed over next moves.

## Complexity

- Time: O(fuel * n^2)
- Space: O(fuel * n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
