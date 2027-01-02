# Number of Subarrays with Bounded Maximum

**Difficulty:** Medium · **Source:** [LeetCode 795](https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/)

## Problem

Count subarrays whose maximum lies in `[left, right]`.

## Example

```text
input:  [2, 1, 4, 3], 2, 3
output: 3
```

## Approach

For each end, valid starts run up to the **last in-range element**, after the last too-large one.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
