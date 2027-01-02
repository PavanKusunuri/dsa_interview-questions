# Maximum Sum of Almost Unique Subarray

**Difficulty:** Medium · **Source:** [LeetCode 2841](https://leetcode.com/problems/maximum-sum-of-almost-unique-subarray/)

## Problem

Largest window sum of length `k` having at least `m` distinct values.

## Example

```text
input:  [2, 6, 7, 3, 1, 7], 3, 4
output: 18
```

## Approach

**Fixed sliding window** with value counts and a running sum.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
