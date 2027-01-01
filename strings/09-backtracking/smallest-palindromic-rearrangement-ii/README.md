# K-th Smallest Palindromic Rearrangement

**Difficulty:** Hard · **Source:** [LeetCode 3518](https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/)

## Problem

Return the `k`-th smallest distinct palindromic rearrangement, or `""`.

## Example

```text
input:  "abba", 2
output: "baab"
```

## Approach

Build the left half letter by letter, counting the arrangements that start with each choice (a multinomial, **capped at `k`** so numbers stay small) and skipping whole blocks.

## Complexity

- Time: O(n * 26^2)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
