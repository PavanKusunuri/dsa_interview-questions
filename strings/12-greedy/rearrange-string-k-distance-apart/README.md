# Rearrange String k Distance Apart

**Difficulty:** Hard · **Source:** [LeetCode 358](https://leetcode.com/problems/rearrange-string-k-distance-apart/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Rearrange so that equal letters are at least `k` positions apart, or return `""`.

## Example

```text
input:  "aabbcc", 3
output: "abcabc"
```

## Approach

Max-heap by remaining count plus a **cooldown queue**: a used letter becomes available again only after `k` placements. If the heap empties early, it is impossible.

## Complexity

- Time: O(n log 26)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
