# Maximum Pulse Value After One Subarray Rotation

**Difficulty:** Medium · **Source:** [LeetCode 4058](https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/)

## Problem

Best alternating sum after rotating one subarray left by one.

## Example

```text
input:  [1, 5, 2]
output: 6
```

## Approach

The gain depends on two prefix sums: keep the **best left end for each parity**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
