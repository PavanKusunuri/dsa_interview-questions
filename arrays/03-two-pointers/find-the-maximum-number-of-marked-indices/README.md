# Find the Maximum Number of Marked Indices

**Difficulty:** Medium · **Source:** [LeetCode 2576](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/)

## Problem

Most indices that can be marked in pairs where one is at least double the other.

## Example

```text
input:  [3, 5, 2, 4]
output: 2
```

## Approach

Sort and match **small values from the first half** with large ones from the second.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
