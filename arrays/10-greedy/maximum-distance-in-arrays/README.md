# Maximum Distance in Arrays

**Difficulty:** Medium · **Source:** [LeetCode 624](https://leetcode.com/problems/maximum-distance-in-arrays/)

## Problem

Largest difference between values taken from two different sorted arrays.

## Example

```text
input:  [[1, 2, 3], [4, 5], [1, 2, 3]]
output: 4
```

## Approach

Sweep the arrays, comparing each one's ends with the **best minimum and maximum seen earlier**.

## Complexity

- Time: O(m)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
