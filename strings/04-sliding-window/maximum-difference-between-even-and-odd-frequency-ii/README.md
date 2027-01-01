# Largest Odd-Minus-Even Frequency II

**Difficulty:** Hard · **Source:** [LeetCode 3445](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-ii/)

## Problem

Over substrings of length at least `k`, maximise `freq[a] - freq[b]` where `freq[a]` is odd and `freq[b]` is even and non-zero.

## Example

```text
input:  "12233", 4
output: -1
```

## Approach

For each pair of digits, use **prefix counts**. A left end becomes usable once the window is long enough and holds two more `b`s; keep the best usable one for each parity combination.

## Complexity

- Time: O(20 * n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
