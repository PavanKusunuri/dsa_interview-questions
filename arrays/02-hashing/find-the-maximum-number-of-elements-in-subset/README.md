# Find the Maximum Number of Elements in Subset

**Difficulty:** Medium · **Source:** [LeetCode 3020](https://leetcode.com/problems/find-the-maximum-number-of-elements-in-subset/)

## Problem

Longest symmetric chain of repeated squaring that can be picked.

## Example

```text
input:  [5, 4, 1, 2, 2]
output: 3
```

## Approach

From each base, **climb while two copies exist**, then add a single peak.

## Complexity

- Time: O(n log log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
