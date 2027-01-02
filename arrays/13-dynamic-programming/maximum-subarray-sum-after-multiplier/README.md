# Maximum Subarray Sum After Multiplier

**Difficulty:** Medium · **Source:** [LeetCode 3976](https://leetcode.com/problems/maximum-subarray-sum-after-multiplier/)

## Problem

Best subarray sum after multiplying or dividing one subarray by `k`.

## Example

```text
input:  [1, -2, 3, 4, -5], 2
output: 14
```

## Approach

**Kadane with before, during and after states**, plus plain sums that can leave the change outside.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
