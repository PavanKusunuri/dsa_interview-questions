# Count and Say

**Difficulty:** Medium · **Source:** [LeetCode 38](https://leetcode.com/problems/count-and-say/)

## Problem

Term 1 is `1`; each next term reads the previous aloud (`21` is "one 2, one 1", giving `1211`). Return term `n`.

## Example

```text
input:  1
output: "1"
```

## Approach

Apply run-length encoding `n - 1` times.

## Complexity

- Time: O(n * L), where L is the term length
- Space: O(L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
