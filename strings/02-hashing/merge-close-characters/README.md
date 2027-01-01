# Merge Equal Characters that are Close

**Difficulty:** Medium · **Source:** [LeetCode 3853](https://leetcode.com/problems/merge-close-characters/)

## Problem

While two equal characters are at most `k` apart, delete the later one (leftmost pair first).

## Example

```text
input:  "abca", 3
output: "abc"
```

## Approach

Build the result; skip a character already present among the **last `k`** kept.

## Complexity

- Time: O(n * k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
