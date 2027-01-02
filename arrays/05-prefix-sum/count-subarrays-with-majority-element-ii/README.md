# Count Subarrays With Majority Element II

**Difficulty:** Hard · **Source:** [LeetCode 3739](https://leetcode.com/problems/count-subarrays-with-majority-element-ii/)

## Problem

Count subarrays where `target` is the majority (large input).

## Example

```text
input:  [1, 2, 2, 3], 2
output: 5
```

## Approach

The +1/-1 prefix moves by one, so the **number of smaller earlier prefixes** updates in O(1).

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
