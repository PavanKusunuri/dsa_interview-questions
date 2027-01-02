# Number of Subarrays With LCM Equal to K

**Difficulty:** Medium · **Source:** [LeetCode 2470](https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/)

## Problem

Count subarrays whose least common multiple is `k`.

## Example

```text
input:  [3, 6, 2, 7, 1], 6
output: 4
```

## Approach

Extend from each start, stopping once the lcm **stops dividing `k`**.

## Complexity

- Time: O(n^2 log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
