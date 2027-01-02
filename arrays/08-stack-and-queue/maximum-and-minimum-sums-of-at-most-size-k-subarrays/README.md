# Maximum and Minimum Sums of at Most Size K Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 3430](https://leetcode.com/problems/maximum-and-minimum-sums-of-at-most-size-k-subarrays/)

## Problem

Sum of max plus min over all subarrays of length at most `k`.

## Example

```text
input:  [1, 2, 3], 2
output: 20
```

## Approach

**Monotonic stack spans** for each element; count the windows of size at most `k` inside a span in closed form.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
