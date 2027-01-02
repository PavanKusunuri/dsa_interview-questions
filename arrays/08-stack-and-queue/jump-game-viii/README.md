# Jump Game VIII

**Difficulty:** Medium · **Source:** [LeetCode 2297](https://leetcode.com/problems/jump-game-viii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Jump from `i` to `j > i` when `j` is the next element `>= nums[i]` or the next element `< nums[i]`, paying `costs[j]`. Return the cheapest way to reach the end.

## Example

```text
input:  [3, 2, 4, 4, 1], [3, 7, 6, 4, 2]
output: 8
```

## Approach

Two **monotonic stacks** give both jumps as we relax forward.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
