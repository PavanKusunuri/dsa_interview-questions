# Split Array With Minimum Difference

**Difficulty:** Medium · **Source:** [LeetCode 3698](https://leetcode.com/problems/split-array-with-minimum-difference/)

## Problem

Split into an increasing part and a decreasing part with the closest sums.

## Example

```text
input:  [1, 3, 2]
output: 2
```

## Approach

Valid cuts lie where the **increasing prefix and decreasing suffix overlap**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
