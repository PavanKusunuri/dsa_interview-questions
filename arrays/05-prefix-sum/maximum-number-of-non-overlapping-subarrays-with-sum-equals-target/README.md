# Maximum Number of Non-Overlapping Subarrays With Sum Equals Target

**Difficulty:** Medium · **Source:** [LeetCode 1546](https://leetcode.com/problems/maximum-number-of-non-overlapping-subarrays-with-sum-equals-target/)

## Problem

Most non-overlapping subarrays that each sum to `target`.

## Example

```text
input:  [1, 1, 1, 1, 1], 2
output: 2
```

## Approach

**Greedy:** cut as soon as a match appears, then forget the earlier prefix sums.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
