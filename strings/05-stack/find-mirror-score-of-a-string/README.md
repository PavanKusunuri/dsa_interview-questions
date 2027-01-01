# Mirror Score

**Difficulty:** Medium · **Source:** [LeetCode 3412](https://leetcode.com/problems/find-mirror-score-of-a-string/)

## Problem

Pair each letter with the closest earlier unmatched mirror letter (`a`-`z`, `b`-`y`, …) and add the distance.

## Example

```text
input:  "aczzx"
output: 5
```

## Approach

Keep a **stack of positions** for every letter.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
