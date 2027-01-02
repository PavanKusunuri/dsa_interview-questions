# Maximum Value Sum by Placing Three Rooks II

**Difficulty:** Hard · **Source:** [LeetCode 3257](https://leetcode.com/problems/maximum-value-sum-by-placing-three-rooks-ii/)

## Problem

Best total for three non-attacking rooks (large board).

## Example

```text
input:  [[-3, 1, 1, 1], [-3, 1, -3, 1], [-3, 2, 1, 1]]
output: 4
```

## Approach

Keep the **top 3 distinct columns** above and below each middle row, combined with its 3 best cells.

## Complexity

- Time: O(mn)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
