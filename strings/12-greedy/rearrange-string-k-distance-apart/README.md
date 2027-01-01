# Rearrange String k Distance Apart

**Difficulty:** Hard · **Source:** [LeetCode 358](https://leetcode.com/problems/rearrange-string-k-distance-apart/)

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
