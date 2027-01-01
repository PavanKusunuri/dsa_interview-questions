# Jump Game VII

**Difficulty:** Medium · **Source:** [LeetCode 1871](https://leetcode.com/problems/jump-game-vii/)

## Problem

From index 0, jump forward between `min_jump` and `max_jump` steps, landing only on `0`. Can you reach the end?

## Example

```text
input:  "011010", 2, 3
output: true
```

## Approach

Index `i` is reachable if any index in a sliding range behind it is. Keep a **count** of reachable indices in that window.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
