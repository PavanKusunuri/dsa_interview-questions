# Two-Letter Card Game

**Difficulty:** Medium · **Source:** [LeetCode 3664](https://leetcode.com/problems/two-letter-card-game/)

## Problem

Score a point by removing two cards that both contain `x` and differ in exactly one position. Maximise points.

## Example

```text
input:  ["aa", "ab", "ba", "ac"], "a"
output: 2
```

## Approach

Cards `x?` pair only among themselves (likewise `?x`), needing different other letters: `min(total // 2, total - largest)`. Cards `xx` can join either group, so try **every split**.

## Complexity

- Time: O(n)
- Space: O(10)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
