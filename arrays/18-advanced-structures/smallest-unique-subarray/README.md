# Smallest Unique Subarray

**Difficulty:** Hard · **Source:** [LeetCode 3934](https://leetcode.com/problems/smallest-unique-subarray/)

## Problem

Length of the shortest subarray that occurs only once.

## Example

```text
input:  [3, 3, 3]
output: 3
```

## Approach

Build a **suffix array with LCPs**: a suffix becomes unique one step past its longest neighbour match.

## Complexity

- Time: O(n log^2 n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
