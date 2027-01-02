# Maximum Average Pass Ratio

**Difficulty:** Medium · **Source:** [LeetCode 1792](https://leetcode.com/problems/maximum-average-pass-ratio/)

## Problem

Add passing students to classes to maximise the average pass ratio.

## Example

```text
input:  [[1, 2], [3, 5], [2, 2]], 2
output: 0.78333
```

## Approach

**Greedy with a max-heap** on the gain from one more student; the gain shrinks each time.

## Complexity

- Time: O((n + k) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
