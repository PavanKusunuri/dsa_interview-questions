# Maximum Alternating Subarray Sum

**Difficulty:** Medium · **Source:** [LeetCode 2036](https://leetcode.com/problems/maximum-alternating-subarray-sum/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return the largest `nums[i] - nums[i+1] + nums[i+2] - ...` over all subarrays.

## Example

```text
input:  [3, -1, 1, 2]
output: 5
```

## Approach

Track the best subarray ending here with the last term **added** and **subtracted**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
