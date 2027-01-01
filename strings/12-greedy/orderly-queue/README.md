# Orderly Queue

**Difficulty:** Hard · **Source:** [LeetCode 899](https://leetcode.com/problems/orderly-queue/)

## Problem

You may repeatedly move one of the first `k` letters to the end. Return the smallest string reachable.

## Example

```text
input:  "cba", 1
output: "acb"
```

## Approach

- `k == 1`: only rotations are possible, so take the minimum rotation.
- `k >= 2`: any two adjacent letters can be swapped, so the sorted string is reachable.

## Complexity

- Time: O(n^2) for k = 1, O(n log n) otherwise
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
