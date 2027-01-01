# Count the Repetitions

**Difficulty:** Hard · **Source:** [LeetCode 466](https://leetcode.com/problems/count-the-repetitions/)

## Problem

Let `[s, n]` mean `s` repeated `n` times. Find the largest `m` such that `[[s2, n2], m]` is a subsequence of `[s1, n1]`.

## Example

```text
input:  "acb", 4, "ab", 2
output: 2
```

## Approach

Match `s2` greedily while reading copies of `s1`. The position inside `s2` after each copy can take only `len(s2)` values, so it **repeats**: skip whole cycles arithmetically and finish the remainder by hand.

## Complexity

- Time: O(len(s1) * len(s2))
- Space: O(len(s2))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
