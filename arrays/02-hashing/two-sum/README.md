# Two Sum

**Difficulty:** Easy · **Source:** [LeetCode 1](https://leetcode.com/problems/two-sum/)

## Problem

Return the indices of the two numbers that add up to `target`. Exactly one pair exists.

## Example

```text
input:  [2, 7, 11, 15], 9
output: [0, 1]
```

## Approach

As you scan, ask whether `target - x` was **already seen**; a map from value to index answers that at once.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
