# Count Bowl Subarrays

**Difficulty:** Medium · **Source:** [LeetCode 3676](https://leetcode.com/problems/count-bowl-subarrays/)

## Problem

Count subarrays whose ends both exceed everything between them.

## Example

```text
input:  [2, 5, 3, 1, 4]
output: 2
```

## Approach

A **monotonic stack** enumerates every pair of ends that can see each other.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
