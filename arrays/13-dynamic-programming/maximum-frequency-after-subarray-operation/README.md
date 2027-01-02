# Maximum Frequency After Subarray Operation

**Difficulty:** Medium · **Source:** [LeetCode 3434](https://leetcode.com/problems/maximum-frequency-after-subarray-operation/)

## Problem

Most copies of `k` after adding one value to one subarray.

## Example

```text
input:  [1, 2, 3, 4, 5, 6], 1
output: 2
```

## Approach

For each other value run **Kadane** on +1 for that value and -1 for `k`.

## Complexity

- Time: O(50 n)
- Space: O(50)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
