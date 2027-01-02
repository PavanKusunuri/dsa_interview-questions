# Windows of K Distinct Letters

**Difficulty:** Medium · **Source:** [LeetCode 1100](https://leetcode.com/problems/find-k-length-substrings-with-no-repeated-characters/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count substrings of length `k` whose letters are all different.

## Example

```text
input:  "havefunonleetcode", 5
output: 6
```

## Approach

Slide a window that never holds a repeat; each time it reaches length `k`, count it.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
