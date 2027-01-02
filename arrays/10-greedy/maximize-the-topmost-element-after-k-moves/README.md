# Maximize the Topmost Element After K Moves

**Difficulty:** Medium · **Source:** [LeetCode 2202](https://leetcode.com/problems/maximize-the-topmost-element-after-k-moves/)

## Problem

Largest possible top of a pile after exactly `k` remove or put-back moves.

## Example

```text
input:  [5, 2, 2, 4, 0, 6], 4
output: 5
```

## Approach

Either put back the best of the **first `k - 1`** removed, or leave element `k` on top.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
