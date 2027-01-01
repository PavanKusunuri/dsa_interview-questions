# Letter Case Permutation

**Difficulty:** Medium · **Source:** [LeetCode 784](https://leetcode.com/problems/letter-case-permutation/)

## Problem

Return every string obtained by changing the case of any letters.

## Example

```text
input:  "a1b2"
output: ["a1b2", "a1B2", "A1b2", "A1B2"]
```

## Approach

Extend the list of prefixes one character at a time; a letter branches into two cases, a digit into one.

## Complexity

- Time: O(n * 2^L), where L is the number of letters
- Space: O(n * 2^L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
