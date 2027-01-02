# Taking Maximum Energy From the Mystic Dungeon

**Difficulty:** Medium · **Source:** [LeetCode 3147](https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/)

## Problem

Best energy sum from a start index jumping by `k` to the end.

## Example

```text
input:  [5, 2, -10, -5, 1], 3
output: 3
```

## Approach

**Suffix sums in steps of `k`**, computed from the back.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
