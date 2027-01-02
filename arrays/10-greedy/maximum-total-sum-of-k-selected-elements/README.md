# Maximum Total Sum of K Selected Elements

**Difficulty:** Medium · **Source:** [LeetCode 3974](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/)

## Problem

Best total of `k` elements with a shrinking multiplier.

## Example

```text
input:  [6, 1, 2, 9], 3, 2
output: 26
```

## Approach

Give the **largest values the largest multipliers**, never below 1.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
