# Count Almost Equal Pairs I

**Difficulty:** Medium · **Source:** [LeetCode 3265](https://leetcode.com/problems/count-almost-equal-pairs-i/)

## Problem

Pairs that become equal with at most one digit swap (small input).

## Example

```text
input:  [3, 12, 30, 17, 21]
output: 2
```

## Approach

Generate **all one-swap variants** of each number and count earlier matches.

## Complexity

- Time: O(n d^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
