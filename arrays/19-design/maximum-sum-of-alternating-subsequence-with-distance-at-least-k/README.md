# Maximum Sum of Alternating Subsequence With Distance at Least K

**Difficulty:** Hard · **Source:** [LeetCode 3915](https://leetcode.com/problems/maximum-sum-of-alternating-subsequence-with-distance-at-least-k/)

## Problem

Best alternating subsequence with chosen indices at least `k` apart.

## Example

```text
input:  [5, 4, 2], 2
output: 7
```

## Approach

DP on the last direction, with **Fenwick trees for prefix and suffix maxima** over values.

## Complexity

- Time: O(n log V)
- Space: O(n + V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
