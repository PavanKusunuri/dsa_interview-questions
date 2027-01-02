# Merge Similar Items

**Difficulty:** Easy · **Source:** [LeetCode 2363](https://leetcode.com/problems/merge-similar-items/)

## Problem

Combine two item lists, adding the weights of equal values.

## Example

```text
input:  [[1, 1], [4, 5], [3, 8]], [[3, 1], [1, 5]]
output: [[1, 6], [3, 9], [4, 5]]
```

## Approach

**Accumulate into a map**, then sort by value.

## Complexity

- Time: O((n + m) log(n + m))
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
