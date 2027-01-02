# Count Valid Suffix Sorts II

**Difficulty:** Hard · **Source:** [LeetCode 4109](https://leetcode.com/problems/count-valid-suffix-sorts-ii/)

## Problem

The same count for every window of a longer target.

## Example

```text
input:  [2, 2, 3], [2, 2, 3, 2, 1, 3, 2, 2]
output: [1, 1, 0, 0, 0, 1]
```

## Approach

**Z-function** for the matching prefix, run starts for the sorted tail, and a sliding multiset check.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
