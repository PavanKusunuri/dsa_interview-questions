# Count Subarrays With Fixed Bounds

**Difficulty:** Hard · **Source:** [LeetCode 2444](https://leetcode.com/problems/count-subarrays-with-fixed-bounds/)

## Problem

Count subarrays whose minimum and maximum are exactly the given bounds.

## Example

```text
input:  [1, 3, 5, 2, 7, 5], 1, 5
output: 2
```

## Approach

Track the **last out-of-range index** and the last positions of each bound.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
