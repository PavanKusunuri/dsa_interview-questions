# Remove One Letter to Equalise Counts

**Difficulty:** Easy · **Source:** [LeetCode 2423](https://leetcode.com/problems/remove-letter-to-equalize-frequency/)

## Problem

Can removing exactly one character leave every remaining letter with the same count?

## Example

```text
input:  "abcc"
output: true
```

## Approach

Try removing one of each letter and check the remaining counts.

## Complexity

- Time: O(26^2 + n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
