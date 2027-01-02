# Shortest String Containing Two Strings

**Difficulty:** Easy · **Source:** [LeetCode 3571](https://leetcode.com/problems/find-the-shortest-superstring-ii/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Return a shortest string that contains both `s1` and `s2`.

## Example

```text
input:  "aba", "bab"
output: "abab"   (other answers are also valid)
```

## Approach

If one contains the other, return it. Otherwise glue them with the **largest overlap** in either order.

## Complexity

- Time: O(n * m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
