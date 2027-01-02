# Merge Operations to Turn Array Into a Palindrome

**Difficulty:** Medium · **Source:** [LeetCode 2422](https://leetcode.com/problems/merge-operations-to-turn-array-into-a-palindrome/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Merging two adjacent elements replaces them with their sum. Return the fewest merges to make the array a palindrome.

## Example

```text
input:  [4, 3, 2, 1, 2, 3, 1]
output: 2
```

## Approach

**Two pointers** from the ends: grow whichever side has the smaller sum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
