# Maximum Score with Co-Prime Element

**Difficulty:** Hard · **Source:** [LeetCode 3953](https://leetcode.com/problems/maximum-score-with-co-prime-element/)

## Problem

Best value of a coprime element minus the number of changes.

## Example

```text
input:  [3, 4, 6], 5
output: 4
```

## Approach

Count the elements sharing a factor with each value by **Möbius inclusion-exclusion**.

## Complexity

- Time: O(V log V)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
