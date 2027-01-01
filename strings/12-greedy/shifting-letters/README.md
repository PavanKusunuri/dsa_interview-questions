# Shifting Letters

**Difficulty:** Medium · **Source:** [LeetCode 848](https://leetcode.com/problems/shifting-letters/)

## Problem

`shifts[i]` shifts each of the first `i + 1` letters forward that many times.

## Example

```text
input:  "abc", [3, 5, 9]
output: "rpl"
```

## Approach

Letter `i` is shifted by the **suffix sum** of `shifts` from `i`. Accumulate from the right, modulo 26.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
