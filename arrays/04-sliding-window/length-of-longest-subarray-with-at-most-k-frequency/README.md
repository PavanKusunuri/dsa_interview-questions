# Length of Longest Subarray With at Most K Frequency

**Difficulty:** Medium · **Source:** [LeetCode 2958](https://leetcode.com/problems/length-of-longest-subarray-with-at-most-k-frequency/)

## Problem

Longest subarray in which no value appears more than `k` times.

## Example

```text
input:  [1, 2, 3, 1, 2, 3, 1, 2], 2
output: 6
```

## Approach

**Sliding window**, shrinking while the new value is over the limit.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
