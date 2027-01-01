# Rearrange Words by Length

**Difficulty:** Medium · **Source:** [LeetCode 1451](https://leetcode.com/problems/rearrange-words-in-a-sentence/)

## Problem

Order words by length, keeping the original order for ties, and capitalise the new first word.

## Example

```text
input:  "Leetcode is cool"
output: "Is cool leetcode"
```

## Approach

A **stable sort** on length does all the work.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
