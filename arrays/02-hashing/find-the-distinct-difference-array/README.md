# Find the Distinct Difference Array

**Difficulty:** Easy · **Source:** [LeetCode 2670](https://leetcode.com/problems/find-the-distinct-difference-array/)

## Problem

Distinct count of each prefix minus that of the suffix after it.

## Example

```text
input:  [1, 2, 3, 4, 5]
output: [-3, -1, 1, 3, 5]
```

## Approach

Compute **suffix distinct counts** first, then sweep forwards.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
