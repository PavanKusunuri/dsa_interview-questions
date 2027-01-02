# Number of Flowers in Full Bloom

**Difficulty:** Hard · **Source:** [LeetCode 2251](https://leetcode.com/problems/number-of-flowers-in-full-bloom/)

## Problem

How many flowers are in bloom when each person arrives.

## Example

```text
input:  [[1, 6], [3, 7], [9, 12], [4, 13]], [2, 3, 7, 11]
output: [1, 2, 2, 2]
```

## Approach

**Started by then minus ended before then**, from two sorted lists.

## Complexity

- Time: O((n + p) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
