# Get Biggest Three Rhombus Sums in a Grid

**Difficulty:** Medium · **Source:** [LeetCode 1878](https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/)

## Problem

The three largest distinct rhombus border sums.

## Example

```text
input:  [[3, 4, 5, 1, 3], [3, 3, 4, 2, 3], [20, 30, 200, 40, 10], [1, 5, 5, 4, 1], [4, 3, 2, 2, 5]]
output: [228, 216, 211]
```

## Approach

Try every centre-top and size and **walk the four sides**.

## Complexity

- Time: O(mn s^2)
- Space: O(1) besides the set

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
