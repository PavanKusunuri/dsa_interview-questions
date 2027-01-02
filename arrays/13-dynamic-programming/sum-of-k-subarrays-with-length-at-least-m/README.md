# Sum of K Subarrays With Length at Least M

**Difficulty:** Medium · **Source:** [LeetCode 3473](https://leetcode.com/problems/sum-of-k-subarrays-with-length-at-least-m/)

## Problem

Largest total of `k` disjoint subarrays, each at least `m` long.

## Example

```text
input:  [1, 2, -1, 3, 3, 4], 2, 2
output: 13
```

## Approach

DP over the number of subarrays, either **extending the open one** or starting a new one of length `m`.

## Complexity

- Time: O(nk)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
