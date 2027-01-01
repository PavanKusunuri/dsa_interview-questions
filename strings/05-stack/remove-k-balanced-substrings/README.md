# Remove K-Balanced Substrings

**Difficulty:** Medium · **Source:** [LeetCode 3703](https://leetcode.com/problems/remove-k-balanced-substrings/)

## Problem

Repeatedly delete `k` opening brackets followed by `k` closing ones.

## Example

```text
input:  "(())", 1
output: ""
```

## Approach

A **stack of runs** `(character, length)`: when a `k`-long `)` run sits on at least `k` `(`, cancel them.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
