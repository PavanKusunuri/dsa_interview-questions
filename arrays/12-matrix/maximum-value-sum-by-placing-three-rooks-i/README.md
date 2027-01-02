# Maximum Value Sum by Placing Three Rooks I

**Difficulty:** Hard · **Source:** [LeetCode 3256](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-i/)

## Problem

Best total for three non-attacking rooks (small board).

## Example

```text
input:  [[-3, 1, 1, 1], [-3, 1, -3, 1], [-3, 2, 1, 1]]
output: 4
```

## Approach

Fix the **middle row**; the other rooks come from the top 3 columns above and below it.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
